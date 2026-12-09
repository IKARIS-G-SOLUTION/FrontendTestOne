"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const socios = ["Socio X", "Socio Y", "Socio Z", "Socio A", "Socio B", "Socio C"];

export default function SociosCarousel() {
  return (
    <Carousel className="w-full" opts={{ align: "start", loop: true }}>
      <CarouselContent>
        {socios.map((socio) => (
          <CarouselItem
            className="basis-1/2 sm:basis-1/3 lg:basis-1/4 xl:basis-1/5"
            key={socio}
          >
            <div className="flex h-24 items-center justify-center rounded-xl border border-[var(--line)] bg-white px-4 text-center text-lg font-bold text-[var(--foreground)] shadow-sm transition-colors hover:bg-gray-50">
              {socio}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious
        aria-label="Socio anterior"
        className="inset-auto left-2 top-1/2 my-0 -translate-y-1/2 bg-white/90"
      />
      <CarouselNext
        aria-label="Siguiente socio"
        className="inset-auto right-2 top-1/2 my-0 -translate-y-1/2 bg-white/90"
      />
    </Carousel>
  );
}
