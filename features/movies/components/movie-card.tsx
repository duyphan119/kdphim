import Image from "next/image";
import Link from "next/link";

import { PlayCircleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { cn } from "@/lib/utils";
import { APP_DOMAIN_CDN_IMAGE } from "@/lib/constants";

type MovieCardProps = {
  movie: T_Movie;
  direction?: "col" | "row";
  className?: string;
}

export default function MovieCard({
  movie,
  direction = 'col',
  className
}: MovieCardProps) {
  if (!movie) return null;

  const poster = movie.poster_url.startsWith("https")
    ? movie.poster_url
    : `${APP_DOMAIN_CDN_IMAGE}/${movie.poster_url}`;

  return <Link
    href={`/phim/${movie.slug}`}
    title={movie.name}
    className="group min-w-0"
  >
    <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-white/10 bg-zinc-900 shadow-lg shadow-black/20 transition duration-300 group-hover:-translate-y-1 group-hover:border-red-500/60 group-hover:shadow-red-950/30">
      <Image
        unoptimized
        src={poster}
        alt={movie.name}
        fill
        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 28vw, 16vw"
        className="object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-90" />
      <span className="absolute left-2 top-2 rounded-md border border-white/15 bg-black/65 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
        {movie.quality || "HD"}
      </span>
      <span className="absolute right-2 top-2 max-w-[65%] truncate rounded-md bg-red-600 px-2 py-1 text-[10px] font-semibold text-white">
        {movie.episode_current}
      </span>
      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
        <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-300">
          {movie.year} <span className="px-1 text-red-400">/</span> {movie.lang}
        </p>
        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-white transition group-hover:text-red-300 sm:text-base">
          {movie.name}
        </h3>
        <p className="mt-1 line-clamp-1 text-xs text-zinc-400">
          {movie.origin_name}
        </p>
      </div>
    </div>
  </Link>
  // return (
  //   <Link
  //     href={`/phim/${movie.slug}`}
  //     title={movie.name}
  //     className={cn("group overflow-hidden rounded-md", direction === "col" ? "block space-y-3" : "flex gap-3", className)}
  //   >
  //     <div className={cn("relative aspect-[2/3] overflow-hidden rounded-md", direction === 'col' ? 'w-full' : 'w-1/2 flex-shrink-0')}>
  //       <Image unoptimized
  //         src={movie.poster_url.startsWith("https") ? movie.poster_url : `${APP_DOMAIN_CDN_IMAGE}/${movie.poster_url}`}
  //         alt={movie.name}
  //         fill
  //         sizes="(max-width: 640px) 50vw,
  //        (max-width: 1024px) 33vw,
  //        (max-width: 1280px) 20vw,
  //        16vw"
  //         loading="eager"
  //         placeholder="blur"
  //         blurDataURL="/images/placeholder-movie.png"
  //         className="object-cover transition duration-500 group-hover:scale-110"
  //       />

  //       <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 transition group-hover:opacity-100" />

  //       <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
  //         <div className="rounded-full bg-red-600 p-4">
  //           <HugeiconsIcon
  //             icon={PlayCircleIcon}
  //             size={34}
  //             color="white"
  //           />
  //         </div>
  //       </div>

  //       <div className="absolute top-0 left-0">
  //         <p className="px-2 py-1 text-xs bg-red-500/90 rounded-ee-md">{movie.episode_current}</p>
  //       </div>
  //       <div className="absolute bottom-0 left-0">
  //         <p className="px-2 py-1 text-xs bg-blue-500/90 rounded-se-md">{movie.lang.toLowerCase().replace("thuyết minh", "TM").replace("lồng tiếng", "LT").replace("v", "V")}</p>
  //       </div>
  //     </div>

  //     <h3 className="line-clamp-2 text-sm font-semibold text-white transition group-hover:text-red-500">
  //       {movie.name}
  //     </h3>
  //   </Link>
  // );
}