
import { Female02Icon, Male02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";

import HomeWatchedMovies from "@/features/watched-movies/components/home-watched-movies";
import { moviesApi } from "@/features/movies/api";
import HeroBanner from "@/features/movies/components/hero-banner";
import MovieCard from "@/features/movies/components/movie-card";
import { countriesApi } from "@/features/countries/api";
import { hotCasts, TMDB_IMAGE_DOMAIN, BANNER_SLUGS, HOT_SLUGS } from "@/lib/constants";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

type HomeMovieSectionProps = {
  title: string;
  eyebrow: string;
  href: string;
  movies: T_Movie[];
};

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const COUNTRY_CONFIG = [
  {
    slug: "trung-quoc",
    title: "Phim Trung Quốc",
    eyebrow: "Tuyển chọn nổi bật",
    href: "/quoc-gia/trung-quoc",
  },
  {
    slug: "han-quoc",
    title: "Phim Hàn Quốc",
    eyebrow: "Không thể bỏ lỡ",
    href: "/quoc-gia/han-quoc",
  },
  {
    slug: "nhat-ban",
    title: "Phim Nhật Bản",
    eyebrow: "Xứ sở hoa anh đào",
    href: "/quoc-gia/nhat-ban",
  },
] as const;

const EXPLORE_LINKS = [
  { label: "Phim bộ", href: "/danh-sach/phim-bo" },
  { label: "Phim lẻ", href: "/danh-sach/phim-le" },
  { label: "Hoạt hình", href: "/danh-sach/hoat-hinh" },
  { label: "Trung Quốc", href: "/quoc-gia/trung-quoc" },
  { label: "Hàn Quốc", href: "/quoc-gia/han-quoc" },
  { label: "Phim hot", href: "/phim-hot" },
] as const;

const MOVIE_LIMIT = 18;
const LATEST_MOVIE_LIMIT = 6;

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------



function getLatestMovies(...groups: T_Movie[][]): T_Movie[] {
  return groups
    .flatMap((movies) => movies.slice(0, LATEST_MOVIE_LIMIT))
    .sort(
      (a, b) =>
        new Date(b.modified.time).getTime() -
        new Date(a.modified.time).getTime(),
    );
}

function getBannerIndex(length: number): number {
  if (length === 0) return 0;

  return Math.floor(Date.now() / (1.5 * 60 * 60 * 1000)) % length;
}

// -----------------------------------------------------------------------------
// Components
// -----------------------------------------------------------------------------

function HomeMovieSection({
  title,
  eyebrow,
  href,
  movies,
}: HomeMovieSectionProps) {
  if (!movies.length) return null;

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

function ExploreNavigation() {
  return (
    <nav
      aria-label="Khám phá phim"
      className="border-y border-white/[0.06] bg-[#0d0e13]"
    >
      <div className="container mx-auto flex flex-wrap items-center gap-2 px-4 py-4 sm:gap-3 sm:py-5">
        <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Khám phá
        </span>

        {EXPLORE_LINKS.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-red-500/50 hover:bg-red-500/10 hover:text-white sm:px-4 sm:text-sm"
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

function FeaturedCasts() {
  if (!hotCasts.length) return null;

  return (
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
  );
}

// -----------------------------------------------------------------------------
// Page
// -----------------------------------------------------------------------------

export default async function Page() {
  // Fetch independent API requests concurrently.
  const [
    homeData,
    bannerResponses,
    chineseResponse,
    koreanResponse,
    japaneseResponse,
  ] = await Promise.all([
    moviesApi.home(),

    Promise.all(
      BANNER_SLUGS.map((slug) => moviesApi.detailsBySlug(slug)),
    ),

    countriesApi.movies("trung-quoc", {
      limit: String(MOVIE_LIMIT),
      page: "1",
    }),

    countriesApi.movies("han-quoc", {
      limit: String(MOVIE_LIMIT),
      page: "1",
    }),

    countriesApi.movies("nhat-ban", {
      limit: String(MOVIE_LIMIT),
      page: "1",
    }),
  ]);

  const hotMovies = await Promise.all(
    HOT_SLUGS.slice(0, 12).map((slug) => moviesApi.detailsBySlug(slug))
  )

  // Banner
  const bannerItems = bannerResponses.filter(
    (item): item is { movie: T_Movie; episodes: T_Episode[] } =>
      item !== null,
  );

  const bannerInitialIndex = getBannerIndex(bannerItems.length);

  // Country movies
  const countryMovies = [
    chineseResponse?.items ?? [],
    koreanResponse?.items ?? [],
    japaneseResponse?.items ?? [],
  ];

  // Latest movies from all countries
  const latestMovies = getLatestMovies(...countryMovies);

  const countrySections = [
    {
      ...COUNTRY_CONFIG[0],
      movies: countryMovies[0].slice(LATEST_MOVIE_LIMIT),
    },
    {
      ...COUNTRY_CONFIG[1],
      movies: countryMovies[1].slice(LATEST_MOVIE_LIMIT),
    },
    {
      ...COUNTRY_CONFIG[2],
      movies: countryMovies[2].slice(LATEST_MOVIE_LIMIT),
    },
  ];

  return (
    <main className="min-h-screen bg-[#08090d] text-white">
      {/* Hero */}
      {bannerItems.length > 0 ? (
        <HeroBanner
          items={bannerItems}
          initialIndex={bannerInitialIndex}
        />
      ) : (
        <div className="h-20" />
      )}

      {/* Explore */}
      <ExploreNavigation />

      {/* Watched movies */}
      <HomeWatchedMovies />

      {/* Latest movies */}
      <HomeMovieSection
        title="Phim mới cập nhật"
        eyebrow="Vừa lên sóng"
        href={`/nam/${new Date().getFullYear()}?country=trung-quoc,han-quoc,nhat-ban`}
        movies={latestMovies}
      />

      {/* Hot movies */}
      <div className="border-y border-white/[0.06] bg-[#0d0e13]">
        <HomeMovieSection
          title="Đang được quan tâm"
          eyebrow="Top phim hôm nay"
          href="/phim-hot"
          movies={(hotMovies.filter((item) => item ? true : false) as { movie: T_Movie }[]).map((item) => item.movie)}
        />
      </div>

      {/* Country movie sections */}
      {countrySections.map((section, index) => (
        <div
          key={section.slug}
          className={
            index % 2 === 1
              ? "border-y border-white/[0.06] bg-[#0d0e13]"
              : ""
          }
        >
          <HomeMovieSection
            title={section.title}
            eyebrow={section.eyebrow}
            href={section.href}
            movies={section.movies}
          />
        </div>
      ))}

      {/* Featured casts */}
      <FeaturedCasts />
    </main>
  );
}
