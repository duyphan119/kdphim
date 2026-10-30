"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { watchedMoviesApi } from "../api";
import WatchedMovieCard from "./watched-movie-card";



export default function HomeWatchedMovies() {
  const [movies, setMovies] = useState<T_WatchedMovie[]>([])

  useEffect(() => {
    (() => {
      const { items: watchedMovies } = watchedMoviesApi.items({ page: "1", limit: "6" });
      setMovies(watchedMovies)
    })()
  }, [])


  if (movies.length === 0) return null;
  return (
    <section className="border-b border-white/[0.06] bg-[#0d0e13] py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-red-400 sm:text-xs">
              Tiếp tục hành trình
            </p>
            <h2 className="text-xl font-black tracking-tight text-white sm:text-3xl">
              Xem tiếp
            </h2>
          </div>

          <Link
            href="/da-xem"
            className="shrink-0 rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-zinc-300 transition hover:border-red-500/50 hover:text-white sm:px-4 sm:text-sm"
          >
            Xem tất cả <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {movies.map((movie) => (
            <WatchedMovieCard key={movie.slug}
              movie={movie}
              imageType="thumb"
            />
          ))}

        </div>
      </div>
    </section>
  )
}