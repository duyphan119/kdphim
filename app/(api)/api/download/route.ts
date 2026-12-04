import ffmpegPath from "ffmpeg-static";
import { spawn } from "node:child_process";
import { moviesApi } from "@/features/movies/api";

export const runtime = "nodejs";
export const maxDuration = 300;

const parseIndex = (value: string | null) => {
  if (!value || !/^(0|[1-9]\d*)$/.test(value)) return null;

  const index = Number(value);
  return Number.isSafeInteger(index) ? index : null;
};

const safeFilename = (value: string) =>
  value
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "_")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[. ]+$/g, "")
    .slice(0, 160) || "video";

export async function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  const slug = searchParams.get("slug");
  const serverIndex = parseIndex(searchParams.get("serverIndex"));
  const episodeIndex = parseIndex(searchParams.get("episodeIndex"));

  if (
    !slug ||
    slug.length > 200 ||
    !/^[a-z0-9-]+$/i.test(slug) ||
    serverIndex === null ||
    episodeIndex === null
  ) {
    return Response.json({ error: "Thông tin tập phim không hợp lệ." }, { status: 400 });
  }

  if (!ffmpegPath) {
    return Response.json(
      { error: "FFmpeg không hỗ trợ hệ điều hành hoặc kiến trúc máy chủ này." },
      { status: 503 },
    );
  }

  const data = await moviesApi.detailsBySlug(slug);
  if (!data?.movie) {
    return Response.json({ error: "Không tìm thấy phim." }, { status: 404 });
  }

  const episode = data.episodes[serverIndex];
  const item = episode?.server_data[episodeIndex];
  if (!episode || !item) {
    return Response.json({ error: "Không tìm thấy tập phim." }, { status: 404 });
  }

  let sourceUrl: URL;
  try {
    sourceUrl = new URL(item.link_m3u8);
  } catch {
    return Response.json({ error: "Nguồn video không hợp lệ." }, { status: 502 });
  }

  if (
    !["http:", "https:"].includes(sourceUrl.protocol) ||
    sourceUrl.username ||
    sourceUrl.password
  ) {
    return Response.json({ error: "Nguồn video không được hỗ trợ." }, { status: 502 });
  }

  const ffmpeg = spawn(
    ffmpegPath,
    [
      "-hide_banner",
      "-loglevel",
      "error",
      "-nostdin",
      "-protocol_whitelist",
      "http,https,tcp,tls,crypto",
      "-i",
      sourceUrl.href,
      "-map",
      "0:v:0",
      "-map",
      "0:a:0?",
      "-c",
      "copy",
      "-bsf:a",
      "aac_adtstoasc",
      "-movflags",
      "frag_keyframe+empty_moov+default_base_moof",
      "-f",
      "mp4",
      "pipe:1",
    ],
    { stdio: ["ignore", "pipe", "pipe"], windowsHide: true },
  );

  const processClosed = new Promise<{
    code: number | null;
    signal: NodeJS.Signals | null;
  }>((resolve) => {
    ffmpeg.once("close", (code, signal) => resolve({ code, signal }));
  });

  try {
    await new Promise<void>((resolve, reject) => {
      ffmpeg.once("spawn", resolve);
      ffmpeg.once("error", reject);
    });
  } catch (error) {
    console.error("Unable to start FFmpeg for movie download", error);
    return Response.json(
      { error: "Không thể khởi động bộ chuyển đổi video." },
      { status: 500 },
    );
  }

  let stderr = "";
  ffmpeg.stderr.on("data", (chunk: Buffer) => {
    stderr = (stderr + chunk.toString("utf8")).slice(-4000);
  });

  let streamFinished = false;
  const output = ffmpeg.stdout[Symbol.asyncIterator]();
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      ffmpeg.on("error", (error) => {
        if (streamFinished) return;
        streamFinished = true;
        console.error("Movie download conversion failed", error);
        controller.error(error);
      });
    },
    async pull(controller) {
      if (streamFinished) return;

      try {
        const { done, value } = await output.next();
        if (streamFinished) return;

        if (!done) {
          controller.enqueue(value);
          return;
        }

        const { code, signal } = await processClosed;
        if (code === 0) {
          streamFinished = true;
          controller.close();
          return;
        }

        streamFinished = true;
        console.error("Movie download conversion failed", {
          code,
          signal,
          stderr,
        });
        controller.error(new Error("FFmpeg could not convert the HLS stream."));
      } catch (error) {
        if (streamFinished) return;
        streamFinished = true;
        console.error("Movie download conversion failed", error);
        controller.error(error);
      }
    },
    cancel() {
      streamFinished = true;
      ffmpeg.kill("SIGTERM");
    },
  });

  const filename = `${safeFilename(`${data.movie.name} - ${item.name}`)}.mp4`;
  const fallbackFilename = filename
    .replace(/[^\x20-\x7E]/g, "_")
    .replace(/["\\]/g, "_");
  const encodedFilename = encodeURIComponent(filename).replace(
    /['()*]/g,
    (character) => `%${character.charCodeAt(0).toString(16).toUpperCase()}`,
  );

  return new Response(body, {
    headers: {
      "Cache-Control": "no-store",
      "Content-Disposition": `attachment; filename="${fallbackFilename}"; filename*=UTF-8''${encodedFilename}`,
      "Content-Type": "video/mp4",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
