import { Female02Icon, Male02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";

import HomeWatchedMovies from "@/features/watched-movies/components/home-watched-movies";
import { moviesApi } from "@/features/movies/api";
import HeroBanner from "@/features/movies/components/hero-banner";
import { hotCasts, TMDB_IMAGE_DOMAIN, APP_DOMAIN_CDN_IMAGE } from "@/lib/constants";
import MovieCard from "@/features/movies/components/movie-card";

type HomeMovieSectionProps = {
  title: string;
  eyebrow: string;
  href: string;
  movies: T_Movie[];
};



function HomeMovieSection({
  title,
  eyebrow,
  href,
  movies,
}: HomeMovieSectionProps) {
  if (movies.length === 0) return null;

  return (
    <section className="py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-red-400 sm:text-xs">
              {eyebrow}
            </p>
            <h2 className="text-xl font-black tracking-tight text-white sm:text-3xl">
              {title}
            </h2>
          </div>
          <Link
            href={href}
            className="shrink-0 rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-zinc-300 transition hover:border-red-500/50 hover:text-white sm:px-4 sm:text-sm"
          >
            Xem tất cả <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
          {movies.map((movie) => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function Page() {
  const {
    bannerMovie,
    hotMovies,
    latestMovies,
    chineseMovies,
    koreanMovies,
    chineseHistoricalMovies,
    koreanRomanticMovies,
  } = await moviesApi.home();

  return (
    <main className="min-h-screen bg-[#08090d] text-white">
      {bannerMovie ? (
        <HeroBanner
          movie={bannerMovie.movie}
          episodes={bannerMovie.episodes}
        />
      ) : (
        <div className="h-20" />
      )}

      <div className="border-y border-white/[0.06] bg-[#0d0e13]">
        <div className="container mx-auto flex flex-wrap items-center gap-2 px-4 py-4 sm:gap-3 sm:py-5">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Khám phá
          </span>
          {[
            ["Phim bộ", "/danh-sach/phim-bo"],
            ["Phim lẻ", "/danh-sach/phim-le"],
            ["Hoạt hình", "/danh-sach/hoat-hinh"],
            ["Trung Quốc", "/quoc-gia/trung-quoc"],
            ["Hàn Quốc", "/quoc-gia/han-quoc"],
            ["Phim hot", "/phim-hot"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-red-500/50 hover:bg-red-500/10 hover:text-white sm:px-4 sm:text-sm"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      <HomeWatchedMovies />

      <HomeMovieSection
        title="Phim mới cập nhật"
        eyebrow="Vừa lên sóng"
        href={`/nam/${new Date().getFullYear()}?country=trung-quoc,han-quoc`}
        movies={latestMovies}
      />

      <div className="border-y border-white/[0.06] bg-[#0d0e13]">
        <HomeMovieSection
          title="Cổ trang Trung Quốc"
          eyebrow="Chuyện xưa màn ảnh"
          href="/quoc-gia/trung-quoc?category=co-trang"
          movies={chineseHistoricalMovies}
        />
      </div>

      <HomeMovieSection
        title="Tình cảm Hàn Quốc"
        eyebrow="Một chút rung động"
        href="/quoc-gia/han-quoc?category=tinh-cam"
        movies={koreanRomanticMovies}
      />

      <div className="border-y border-white/[0.06] bg-[#0d0e13]">
        <HomeMovieSection
          title="Đang được quan tâm"
          eyebrow="Top phim hôm nay"
          href="/phim-hot"
          movies={hotMovies}
        />
      </div>

      <HomeMovieSection
        title="Phim Trung Quốc"
        eyebrow="Tuyển chọn nổi bật"
        href="/quoc-gia/trung-quoc"
        movies={chineseMovies}
      />

      <div className="border-y border-white/[0.06] bg-[#0d0e13]">
        <HomeMovieSection
          title="Phim Hàn Quốc"
          eyebrow="Không thể bỏ lỡ"
          href="/quoc-gia/han-quoc"
          movies={koreanMovies}
        />
      </div>

      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="mb-6 sm:mb-8">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-red-400 sm:text-xs">
              Gương mặt quen thuộc
            </p>
            <h2 className="text-xl font-black tracking-tight text-white sm:text-3xl">
              Diễn viên nổi bật
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {hotCasts.map((person) => (
              <Link
                key={person.id}
                href={`/dien-vien/${person.id}`}
                className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-zinc-900"
              >
                <Image
                  unoptimized
                  src={`${TMDB_IMAGE_DOMAIN}/t/p/w300${person.profile_path}`}
                  alt={person.name}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 16vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-3">
                  <HugeiconsIcon
                    icon={person.gender === 1 ? Female02Icon : Male02Icon}
                    size={16}
                    className="shrink-0 text-red-300"
                  />
                  <span className="truncate text-sm font-semibold text-white">
                    {person.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
