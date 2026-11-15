"use client";

import { moviesApi } from "@/features/movies/api";
import { APP_DOMAIN_CDN_IMAGE } from "@/lib/constants";
import {
  ArrowRight,
  Cancel01Icon,
  Search,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useDebounce } from "@uidotdev/usehooks";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Props = {};

export default function HeaderSearch({ }: Props) {
  const searchParams = useSearchParams();
  const [keyword, setKeyword] = useState("");
  const [open, setOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [dataVideos, setDataVideos] = useState<{
    seoOnPage: T_SeoOnPage;
    breadCrumb: T_BreadcrumbItem[];
    params: T_Params;
    items: T_Movie[];
    titlePage: string;
  } | null>(null);

  const divRef = useRef<HTMLDivElement | null>(null);

  const pathname = usePathname();

  const queryKeyword = searchParams.get("keyword") || "";

  const [text] = useDebounce([keyword], 234);

  useEffect(() => {
    if (!text) {
      setDataVideos(null);
      setIsSearching(false);
      return;
    }

    const fetchVideos = async () => {
      setIsSearching(true);
      try {
        const res = await moviesApi.search(text, {
          page: "1",
          limit: "24",
        });

        setDataVideos(res);
      } catch (error) {
        setDataVideos(null);
        console.error("Error fetching videos:", error);
      } finally {
        setIsSearching(false);
      }
    };

    fetchVideos();
  }, [text]);

  useEffect(() => {
    setKeyword(pathname.includes("tim-kiem") ? "" : queryKeyword);
  }, [queryKeyword, pathname]);

  useEffect(() => {
    setOpen(dataVideos ? true : false);
  }, [dataVideos]);

  const handleClose = () => setOpen(false);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      // Nếu click ngoài div
      if (divRef.current && !divRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    // cleanup
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);



  return (
    <div ref={divRef} className="relative w-[min(15rem,42vw)] sm:w-72 lg:w-80">
      <form
        action="/tim-kiem"
        method="get"
        role="search"
        className="group flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 text-zinc-400 shadow-inner transition-colors focus-within:border-red-500/60 focus-within:bg-white/[0.09] focus-within:ring-2 focus-within:ring-red-500/20"
      >
        <HugeiconsIcon
          icon={Search}
          size={18}
          className="shrink-0 transition-colors group-focus-within:text-red-400"
        />
        <input

          placeholder="Tìm phim, diễn viên..."
          name="keyword"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onFocus={() => setOpen(true)}
          aria-label="Tìm phim"
          autoComplete="off"
          className="h-full min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
        />
        {keyword && (
          <button
            type="button"
            aria-label="Xóa từ khóa tìm kiếm"
            onClick={() => setKeyword("")}
            className="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={16} />
          </button>
        )}
      </form>
      {open && keyword.trim() ? (
        <div className="absolute right-0 top-[calc(100%+0.75rem)] z-[60] w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/95 text-white shadow-2xl shadow-black/40 backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Gợi ý tìm kiếm
            </p>
            {dataVideos?.items.length ? (
              <span className="text-xs tabular-nums text-zinc-500">
                {dataVideos.items.length} kết quả
              </span>
            ) : null}
          </div>

          {isSearching ? (
            <p className="px-4 py-6 text-center text-sm text-zinc-400">
              Đang tìm kiếm...
            </p>
          ) : dataVideos?.items.length ? (
            <div className="max-h-[min(60vh,26rem)] overflow-y-auto p-2">
              {dataVideos.items.map((item) => {
                const url = item.thumb_url || item.poster_url || "";
                return (
                  <Link
                    key={item._id}
                    href={`/phim/${item.slug}`}
                    title={item.name}
                    onClick={handleClose}
                    className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  >
                    <span className="relative aspect-video w-24 shrink-0 overflow-hidden rounded-lg bg-white/5">
                      {url ? (
                        <Image
                          unoptimized
                          src={
                            url.startsWith("https")
                              ? url
                              : `${APP_DOMAIN_CDN_IMAGE}/${url}`
                          }
                          alt=""
                          fill
                          sizes="96px"
                          loading="eager"
                          placeholder="blur"
                          blurDataURL="/images/placeholder-movie-16_9.png"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : null}
                    </span>
                    <span className="line-clamp-2 text-sm font-medium leading-5 text-zinc-200 transition-colors group-hover:text-white">
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className="px-4 py-6 text-center text-sm text-zinc-400">
              {dataVideos
                ? "Không tìm thấy phim phù hợp."
                : "Không thể tải gợi ý tìm kiếm."}
            </p>
          )}

          {dataVideos &&
            dataVideos.params.pagination.totalPages > 1 ? (
            <Link
              href={`/tim-kiem?keyword=${encodeURIComponent(keyword)}&page=2`}
              title="Xem thêm kết quả"
              onClick={handleClose}
              className="flex items-center justify-center gap-2 border-t border-white/10 px-4 py-3 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              Xem tất cả kết quả
              <HugeiconsIcon icon={ArrowRight} size={16} />
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
