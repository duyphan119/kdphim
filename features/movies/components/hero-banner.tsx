"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { PlayCircleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { APP_DOMAIN_CDN_IMAGE } from "@/lib/constants";

type HeroBannerProps = {
  items: Array<{
    movie: T_Movie;
    episodes: T_Episode[];
  }>;
  initialIndex: number;
};

export default function HeroBanner({ items, initialIndex }: HeroBannerProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  if (items.length === 0) return null;

  const selectedIndex = activeIndex % items.length;
  const { movie, episodes } = items[selectedIndex];

  const imagePath = movie.thumb_url || movie.poster_url;
  const src = imagePath.startsWith("https")
    ? imagePath
    : `${APP_DOMAIN_CDN_IMAGE}/${imagePath}`;
  const firstEpisode = episodes.find(
    (episode) => episode.server_data?.[0],
  )?.server_data[0];
  const watchNowLink = firstEpisode
    ? `/xem-phim/${movie.slug}/0/${firstEpisode.slug}`
    : `/phim/${movie.slug}`;

  return (
    <section className="relative isolate min-h-[680px] overflow-hidden bg-[#08090d] pt-20 sm:min-h-[740px]">
      <Image
        unoptimized
        src={src}
        alt={movie.name}
        fill
        priority
        className="z-0 object-cover object-[60%_center]"
        sizes="100vw"
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#08090d] via-[#08090d]/85 to-[#08090d]/20" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#08090d] via-transparent to-[#08090d]/30" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_68%_35%,transparent_0%,rgba(8,9,13,0.12)_48%,#08090d_100%)]" />

      <div className="container relative z-20 mx-auto flex min-h-[600px] items-center px-4 pb-20 pt-16 sm:min-h-[660px]">
        <div className="grid w-full items-center gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-red-200 sm:text-xs">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
              Tâm điểm hôm nay
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              {movie.name}
            </h1>
            {movie.origin_name ? (
              <p className="mt-3 text-sm font-medium tracking-wide text-zinc-300 sm:text-base">
                {movie.origin_name}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-200 sm:text-sm">
              <span className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1.5 backdrop-blur">
                {movie.year}
              </span>
              <span className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1.5 backdrop-blur">
                {movie.quality || "HD"}
              </span>
              <span className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1.5 backdrop-blur">
                {movie.episode_current}
              </span>
              {movie.country.slice(0, 2).map(({ name, slug }) => (
                <Link
                  key={slug}
                  href={`/quoc-gia/${slug}`}
                  className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1.5 backdrop-blur transition hover:border-red-400/50"
                >
                  {name}
                </Link>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {movie.category.slice(0, 3).map(({ name, slug }) => (
                <Link
                  key={slug}
                  href={`/the-loai/${slug}`}
                  className="text-xs text-zinc-400 transition hover:text-white"
                >
                  #{name}
                </Link>
              ))}
            </div>

            <div
              dangerouslySetInnerHTML={{ __html: movie.content }}
              className="mt-6 max-w-2xl text-sm leading-7 text-zinc-300 [&_p]:line-clamp-4 sm:text-base"
            />

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={watchNowLink}
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-950/40 transition hover:bg-red-500"
              >
                <HugeiconsIcon icon={PlayCircleIcon} size={20} />
                Xem ngay
              </Link>
              <Link
                href={`/phim/${movie.slug}`}
                className="inline-flex items-center rounded-lg border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                Thông tin phim
              </Link>
            </div>

            {items.length > 1 ? (
              <div
                aria-label="Chọn phim nổi bật"
                className="mt-8 flex max-w-full flex-wrap items-center gap-1"
                role="group"
              >
                {items.map(({ movie: itemMovie }, index) => (
                  <button
                    key={itemMovie._id}
                    type="button"
                    aria-label={`Chọn phim ${itemMovie.name}`}
                    aria-pressed={index === selectedIndex}
                    onClick={() => setActiveIndex(index)}
                    className="group/dot flex h-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090d]"
                  >
                    <span
                      className={`h-2 rounded-full transition-all ${
                        index === selectedIndex
                          ? "w-6 bg-red-500"
                          : "w-2 bg-white/40 group-hover/dot:bg-white/70"
                      }`}
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <Link
            href={`/phim/${movie.slug}`}
            className="group relative mx-auto hidden w-full max-w-[250px] lg:block"
          >
            <div className="absolute -inset-4 rotate-3 rounded-2xl border border-white/10 bg-white/[0.03] transition duration-500 group-hover:rotate-6" />
            <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-white/15 shadow-2xl shadow-black/50">
              <Image
                unoptimized
                src={
                  movie.poster_url.startsWith("https")
                    ? movie.poster_url
                    : `${APP_DOMAIN_CDN_IMAGE}/${movie.poster_url}`
                }
                alt={movie.name}
                fill
                sizes="250px"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}