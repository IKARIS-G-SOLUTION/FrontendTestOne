"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

const banners = [
  {
    eyebrow: "Una selección para todos los días",
    title: "Encuentra algo que te encante.",
    description:
      "Productos sencillos, bien elegidos y listos para acompañarte.",
    background: "#172554",
    artBackground: " #EA580C ",
    artColor: "#f68c70",
    symbols: ["✦", "✿", "◒"],
  },
  {
    eyebrow: "Pequeños detalles, grandes momentos",
    title: "Haz de tu casa tu lugar favorito.",
    description:
      "Encuentra detalles para crear espacios acogedores y familiares.",
    background: "#1E293B",
    artBackground: "#CBD5E1",
    artColor: "#0D9488",
    symbols: ["☼", "✧", "⌂"],
  },
  
];

export default function HeroCarousel() {
  const autoplay = useMemo(
    () =>
      Autoplay({
        delay: 5000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        stopOnFocusIn: true,
      }),
    [],
  );

  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    const handleSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on("select", handleSelect);

    return () => {
      api.off("select", handleSelect);
    };
  }, [api]);

  return (
    <Carousel setApi={setApi}  className="relative w-full min-w-0 flex-1 " opts={{ loop: true }} plugins={[autoplay]}  >
      <CarouselContent className="ml-0">
        {banners.map((banner) => (
          <CarouselItem className="pl-0" key={banner.title}>
            <section className="relative flex min-h-[390px] items-center justify-between overflow-hidden px-[8%] py-16 max-[720px]:min-h-[340px] max-[720px]:px-7 max-[720px]:py-[42px]" style={{ background: banner.background }} >
              <div className="relative z-10 max-w-[500px]">
                <p className="mb-3 text-[0.76rem] font-bold uppercase tracking-[0.12em] text-[#5EEAD4] dark:text-[var(--foreground)]">
                  {banner.eyebrow}
                </p>
                <h1 className="m-0 max-w-[470px] text-[clamp(2.6rem,6vw,4.5rem)] leading-[1.02] tracking-[-0.06em] max-[460px]:text-[2.7rem] text-[#5EEAD4] dark:text-[var(--foreground)]">
                  {banner.title}
                </h1>
                <p className="my-5 mb-7 max-w-[390px] text-[1.05rem] leading-[1.7] text-[#5EEAD4] dark:text-[var(--foreground)]">
                  {banner.description}
                </p>
                <Link
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#CBD5E1] px-[22px] text-[0.92rem] font-bold text-gray-950 transition-transform duration-150 hover:-translate-y-0.5"
                  href="/productos"
                >
                  Ver productos
                </Link>
              </div>
              <div
                className="relative mr-[4%] grid h-[270px] w-[270px] flex-[0_0_270px] rotate-[-8deg] place-items-center rounded-[48%_52%_47%_53%] text-[5rem] max-[720px]:mr-[-70px] max-[720px]:h-[170px] max-[720px]:w-[170px] max-[720px]:flex-[0_0_170px] max-[720px]:text-[3.5rem] max-[720px]:opacity-[0.55] max-[460px]:absolute max-[460px]:right-3 max-[460px]:h-[140px] max-[460px]:w-[140px]"
                style={{
                  background: banner.artBackground,
                  color: banner.artColor,
                }}
                aria-hidden="true"
              >
                <span className="absolute right-7 top-6 text-[2rem] max-[720px]:right-5 max-[720px]:top-4">
                  {banner.symbols[0]}
                </span>
                <span className="absolute bottom-[18px] left-7 text-[3rem] max-[720px]:bottom-3 max-[720px]:left-5">
                  {banner.symbols[1]}
                </span>
                <span>{banner.symbols[2]}</span>
              </div>
            </section>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4">
        <CarouselPrevious className="static translate-y-0 text-white dark:text-white/30" />

        <div className="flex items-center gap-2">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => api?.scrollTo(index)}
              aria-label={`Ir al banner ${index + 1}`}
              aria-current={current === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300  ${
                current === index
                  ? "w-7 bg-white text-white"
                  : "w-2 bg-white/50 hover:bg-white/80 "
              }`}
            />
          ))}
        </div>

        <CarouselNext className="static translate-y-0 text-white dark:text-white/30" />
      </div>
    </Carousel>
  );
}
