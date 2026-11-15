"use client";

import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import queryString from "query-string";
import { useEffect, useRef } from "react";

type Props = {
  pagination: T_Pagination;
  searchParams?: Record<string, string>;
};

export default function MoviesPagination({
  pagination: { currentPage, totalPages },
  searchParams,
}: Props) {
  const pathname = usePathname();
  const router = useRouter();

  const formRef = useRef<HTMLFormElement | null>(null);

  const getHref = (page: number) => {
    const queryParams = queryString.stringify({
      ...searchParams,
      page,
    });
    return `${pathname}?${queryParams}`;
  };

  useEffect(() => {
    formRef.current?.reset();
  }, [searchParams]);

  if (totalPages === 1) return null;

  return (
    <nav aria-label="Phân trang" className="flex justify-center">
      <div className="inline-flex items-center gap-1 rounded-xl border border-border bg-card p-1.5 shadow-sm">
        {currentPage > 1 && (
          <Link
            href={getHref(currentPage - 1)}
            aria-label="Trang trước"
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <HugeiconsIcon
              icon={ArrowLeft01Icon}
              size={18}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            <span className="hidden sm:inline">Trước</span>
          </Link>
        )}

        <form
          ref={formRef}
          className="flex h-10 items-center gap-2 px-2"
          onSubmit={(e) => {
            e.preventDefault();
            const pageValue = new FormData(e.currentTarget).get("page");
            if (typeof pageValue !== "string" || pageValue.trim() === "") return;

            const newPage = Number(pageValue);
            if (
              !Number.isInteger(newPage) ||
              newPage < 1 ||
              newPage > totalPages
            ) {
              return;
            }

            router.push(getHref(newPage));
          }}
        >
          <label
            htmlFor="movies-page"
            className="hidden text-sm font-medium text-muted-foreground sm:inline"
          >
            Trang
          </label>
          <input
            type="number"
            min={1}
            max={totalPages}
            id="movies-page"
            name="page"
            placeholder={currentPage.toString()}
            aria-label="Số trang"
            className="h-8 w-11 rounded-md border border-border bg-background text-center text-sm font-semibold tabular-nums outline-none transition-colors placeholder:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
          <span className="text-sm tabular-nums text-muted-foreground">
            / {totalPages}
          </span>
        </form>

        {currentPage < totalPages && (
          <Link
            href={getHref(currentPage + 1)}
            aria-label="Trang tiếp theo"
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-red-500 px-3 text-sm font-medium text-white transition-colors hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <span className="hidden sm:inline">Tiếp</span>
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              size={18}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        )}
      </div>
    </nav>
  );
}
