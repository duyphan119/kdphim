import { Button } from "@/components/ui/button";
import { moviesApi } from "@/features/movies/api";
import { stripHtml } from "@/lib/utils";
import { Download02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const data = await moviesApi.detailsBySlug(slug);

  if (!data || !data.movie) {
    return {
      title: "KDPhim | Không tìm thấy phim",
      description: "Phim không tồn tại hoặc đã bị xoá.",
    };
  }

  const { movie } = data;

  const title = `KDPhim | Tải phim | ${movie.name}`;

  return {
    title,
    description: stripHtml(movie.content),
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  const data = await moviesApi.detailsBySlug(slug);

  if (!data || !data.movie) return notFound()

  const { movie, episodes } = data;

  return (
    <main className="container mx-auto flex max-w-7xl flex-col gap-6 p-4">
      <header className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-card via-card to-red-950/30 p-6 shadow-sm sm:p-8">
        <div className="relative z-10 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-red-300">
            <HugeiconsIcon icon={Download02Icon} size={14} />
            TẢI PHIM
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {movie.name}
          </h1>
          {movie.origin_name ? (
            <p className="mt-1 text-sm text-muted-foreground">
              {movie.origin_name}
            </p>
          ) : null}
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Chọn máy chủ và tập phim bạn muốn tải xuống.
          </p>
        </div>
        <div className="pointer-events-none absolute -right-8 -top-10 text-red-500/[0.07]">
          <HugeiconsIcon icon={Download02Icon} size={220} />
        </div>
      </header>

      {episodes.length > 0 ? (
        <div className="flex flex-col gap-4">
          {episodes.map((episode, index) => (
            <section
              key={episode.server_name}
              className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
            >
              <header className="flex items-center justify-between gap-4 border-b border-border bg-muted/20 px-4 py-4 sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-red-500/10 text-red-400">
                    <HugeiconsIcon icon={Download02Icon} size={19} />
                  </span>
                  <div className="min-w-0">
                    <h2 className="truncate font-semibold">
                      {episode.server_name}
                    </h2>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {episode.server_data.length} tập
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground">
                  SERVER {index + 1}
                </span>
              </header>

              {episode.server_data.length > 0 ? (
                <div className="grid grid-cols-2 gap-2.5 p-4 sm:grid-cols-3 sm:gap-3 sm:p-5 lg:grid-cols-4 xl:grid-cols-5">
                  {episode.server_data.map((item, episodeIndex) => {
                    return (
                      <form
                        key={item.filename}
                        action="/api/download"
                        method="get"
                        className="w-full"
                      >
                        <input type="hidden" name="slug" value={slug} />
                        <input
                          type="hidden"
                          name="serverIndex"
                          value={index}
                        />
                        <input
                          type="hidden"
                          name="episodeIndex"
                          value={episodeIndex}
                        />
                        <Button
                          type="submit"
                          variant="secondary"
                          className="group h-auto min-h-11 w-full justify-start gap-2.5 border border-border/70 bg-background px-3 py-2 text-left hover:border-red-500/50 hover:bg-red-500/10 hover:text-foreground"
                        >
                          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-red-500/10 text-red-400 transition-colors group-hover:bg-red-500/20">
                            <HugeiconsIcon icon={Download02Icon} size={15} />
                          </span>
                          <span className="truncate">{item.name}</span>
                        </Button>
                      </form>
                    );
                  })}
                </div>
              ) : (
                <p className="px-5 py-6 text-sm text-muted-foreground">
                  Máy chủ này hiện chưa có tập phim.
                </p>
              )}
            </section>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border bg-card/50 px-6 py-12 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-muted text-muted-foreground">
            <HugeiconsIcon icon={Download02Icon} size={22} />
          </span>
          <h2 className="mt-4 font-semibold">Chưa có tập phim để tải</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Danh sách tải xuống hiện chưa được cập nhật.
          </p>
        </div>
      )}
    </main>
  );
}

