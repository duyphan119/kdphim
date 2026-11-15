import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { TMDB_IMAGE_DOMAIN } from "@/lib/constants";
import Image from "next/image";

type MovieCastsProps = {
  images: T_CastImage[] | null;
};

export default function MovieCasts({ images }: MovieCastsProps) {
  const movieImages = images ?? [];

  return (
    <section
      aria-label="Hình ảnh phim"
      className="rounded-sm border border-border bg-card p-4 shadow-sm sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">Hình ảnh</h2>
        {movieImages.length > 0 && (
          <span className="text-sm tabular-nums text-muted-foreground">
            {movieImages.length} ảnh
          </span>
        )}
      </div>

      {movieImages.length > 0 ? (
        <Carousel opts={{ align: "start" }} className="px-1">
          <CarouselContent className="-ml-3">
            {movieImages.map((image, index) => (
              <CarouselItem
                key={`${image.file_path}-${index}`}
                className="basis-[80%] pl-3 sm:basis-[48%] md:basis-1/3 lg:basis-1/4"
              >
                <div
                  className="relative overflow-hidden rounded-lg bg-muted"
                  style={{
                    aspectRatio:
                      image.aspect_ratio > 0 ? image.aspect_ratio : 2 / 3,
                  }}
                >
                  <Image
                    src={`${TMDB_IMAGE_DOMAIN}/t/p/w780${image.file_path}`}
                    alt={`Ảnh phim ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 80vw, (max-width: 768px) 48vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {movieImages.length > 1 && (
            <>
              <CarouselPrevious className="left-2 border-border bg-background/90 shadow-md hover:bg-background" />
              <CarouselNext className="right-2 border-border bg-background/90 shadow-md hover:bg-background" />
            </>
          )}
        </Carousel>
      ) : (
        <p className="text-sm text-muted-foreground">
          Chưa có hình ảnh cho phim này.
        </p>
      )}
    </section>
  );
}
