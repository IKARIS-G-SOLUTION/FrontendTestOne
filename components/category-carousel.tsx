"use client";

import CategoryCard from "@/components/category-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { Category } from "@/lib/categories";

type CategoryCarouselProps = {
  categories: Category[];
};

export default function CategoryCarousel({
  categories,
}: CategoryCarouselProps) {
  return (
    <Carousel className="w-full" opts={{ align: "start", loop: true }}>
      <CarouselContent>
        {categories.map((category) => (
          <CarouselItem
            className="basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
            key={category.slug}
          >
            <CategoryCard category={category} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious
        aria-label="Categoría anterior"
        className="inset-auto left-2 top-1/2 my-0 -translate-y-1/2 bg-white/90"
      />
      <CarouselNext
        aria-label="Siguiente categoría"
        className="inset-auto right-2 top-1/2 my-0 -translate-y-1/2 bg-white/90"
      />
    </Carousel>
  );
}
