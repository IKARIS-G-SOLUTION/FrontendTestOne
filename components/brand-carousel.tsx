"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const brands = ["Marca X", "Marca Y", "Marca Z", "Marca A", "Marca B", "Marca C"];

export default function BrandCarousel() {
  return (
    <Carousel className="w-full" opts={{ align: "start", loop: true }}>
      <CarouselContent>
        {brands.map((brand) => (
          <CarouselItem
            className="basis-1/2 sm:basis-1/3 lg:basis-1/4 xl:basis-1/5"
            key={brand}
          >
            <div className="flex h-24 items-center justify-center rounded-xl border border-[var(--line)] bg-white px-4 text-center text-lg font-bold text-[var(--foreground)] shadow-sm transition-colors hover:bg-gray-50">
              {brand}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious
        aria-label="Marca anterior"
        className="inset-auto left-2 top-1/2 my-0 -translate-y-1/2 bg-white/90"
      />
      <CarouselNext
        aria-label="Siguiente marca"
        className="inset-auto right-2 top-1/2 my-0 -translate-y-1/2 bg-white/90"
      />
    </Carousel>
  );
}
