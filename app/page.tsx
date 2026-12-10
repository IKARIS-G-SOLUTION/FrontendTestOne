import { Suspense } from "react";
import Link from "next/link";
import CategoryCarouselSection from "@/components/category-carousel-section";
import BrandCarousel from "@/components/brand-carousel";
import HeroCarousel from "@/components/hero-carousel";
import {
  CategoryProductsSections,
  ProductSectionsSkeleton,
  WeeklyProductsSection,
} from "@/components/home-product-sections";
import Image from "next/image";
import SociosCarousel from "@/components/socios-carousel";

export default function Home() {
  return (
    <main className="flex-1">
      {/* banner  main*/}
      <div className="   w-full">
        <HeroCarousel />
      </div>

      <section className="mx-auto w-[calc(100%_-_48px)] max-w-[1820px] py-[36px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px] max-[720px]:py-14   ">
        <div className="mb-7">
          <p className="mb-3 text-[0.76rem] font-bold uppercase tracking-[0.12em] text-[#687365]">
            Explora la tienda
          </p>
          <div className=""></div>
          <h2 className="m-0 text-[clamp(1.9rem,4vw,2.6rem)] tracking-[-0.05em] border-l-5 border-[rgb(94,234,212)] pl-5">
            Categorías
          </h2>
        </div>
        <Suspense
          fallback={
            <div className="h-[260px] animate-pulse rounded-2xl bg-muted" />
          }
        >
          <CategoryCarouselSection />
        </Suspense>
      </section>

      <div className="mx-auto w-[calc(100%_-_48px)] max-w-[1820px] py-[36px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px] max-[720px]:py-14 flex lg:flex-row flex-col gap-6 ">
        <aside className="rounded-2xl border-2 bg-blue-500 xl:w-[280px] xl:shrink-0 hidden lg:flex flex-col gap-6 justify-center items-center">
          <div className="flex flex-col items-center  h-full justify-center">
            <p className=" max-w-[470px] text-[clamp(4.6rem,4vw,3.2rem)] leading-[1.02] tracking-[-0.06em] max-[460px]:text-[2.7rem] text-white text-center">
              FLYER TEST
            </p>
          </div>

          <div className=" flex flex-col items-center ">
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--foreground)] px-[22px] text-[0.92rem] font-bold text-white dark:text-gray-950 transition-transform duration-150 hover:-translate-y-0.5 mb-10 my-5"
              href="/productos"
            >
              Ver productos
            </Link>
          </div>
        </aside>

        <Suspense fallback={<ProductSectionsSkeleton />}>
          <WeeklyProductsSection />
        </Suspense>
      </div>

      {/* banner mid */}
      <div className="mx-auto w-[calc(100%_-_48px)] max-w-[1820px] py-[76px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px] max-[720px]:py-14 flex lg:flex-row flex-col gap-6 bg-blue-500 rounded-2xl border-2 justify-center ">
        <p className="mb-10 my-5 max-w-[470px] text-[clamp(4.6rem,4vw,3.2rem)] leading-[1.02] tracking-[-0.06em] max-[460px]:text-[2.7rem] text-white ">
          Banner Test
        </p>
      </div>

      <div className="mx-auto w-[calc(100%_-_48px)] max-w-[1820px] py-[36px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px] max-[720px]:py-14 flex lg:flex-row flex-col gap-6 ">
        <Suspense fallback={<ProductSectionsSkeleton />}>
          <CategoryProductsSections />
        </Suspense>
      </div>

      <div className="mx-auto w-[calc(100%_-_48px)] max-w-[1820px] py-[36px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px] max-[720px]:py-14 flex lg:flex-row flex-col gap-6 "></div>

      {/* marcas  */}
      <section className="mx-auto w-[calc(100%_-_48px)] max-w-[1820px] pb-[36px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px]">
        <div className="mb-7">
          <p className="mb-3 text-[0.76rem] font-bold uppercase tracking-[0.12em] text-[#687365]">
            Nuestras marcas
          </p>
          <h2 className="m-0 text-[clamp(1.9rem,4vw,2.6rem)] tracking-[-0.05em]">
            Marcas que te gustan
          </h2>
        </div>
        <BrandCarousel />
      </section>

      {/* socios  */}
      <section className="mx-auto w-[calc(100%_-_48px)] max-w-[1820px] pb-[36px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px]">
        <div className="mb-7">
          <p className="mb-3 text-[0.76rem] font-bold uppercase tracking-[0.12em] text-[#687365]">
            Nuestras socios
          </p>
          <h2 className="m-0 text-[clamp(1.9rem,4vw,2.6rem)] tracking-[-0.05em]">
            Socios comerciales
          </h2>
        </div>
        <SociosCarousel />
      </section>

      {/* clientes */}
      <section className="mx-auto w-[calc(100%_-_48px)] max-w-[1820px] pb-[36px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px]">
        <div className="mb-7">
          <p className="mb-3 text-[0.76rem] font-bold uppercase tracking-[0.12em] text-[#687365]">
            Nuestros clientes
          </p>
          <h2 className="m-0 text-[clamp(1.9rem,4vw,2.6rem)] tracking-[-0.05em]">
            Lo que dicen sobre nosotros
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-6 max-[720px]:grid-cols-1 max-[720px]:gap-y-5 max-[460px]:grid-cols-1">
          <div className="rounded-2xl border-2 bg-gray-100 p-6">
            <div className="flex flex-row items-center gap-4 mb-4 ">
              <Image
                src={
                  "https://i.pinimg.com/736x/4f/da/80/4fda80692111d1a28c5553df6a343419.jpg"
                }
                alt={"profile1"}
                className="w-32 h-32 rounded-full"
                width={48}
                height={48}
              />
              <div>
                <p className="mb-1 font-bold">Juan Pérez</p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  euismod, nunc ut laoreet tincidunt, nunc nisl aliquam nunc,
                  eget aliquam nisl nunc vel nisl.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border-2 bg-gray-100 p-6">
            <div className="flex flex-row items-center gap-4 mb-4 ">
              <Image
                src={
                  "https://i.pinimg.com/736x/24/e9/e2/24e9e295cfce140d83e256249d9a8b12.jpg"
                }
                alt={"profile2"}
                className="w-32 h-32 rounded-full"
                width={48}
                height={48}
              />
              <div>
                <p className="mb-1 font-bold">John Doe</p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  euismod, nunc ut laoreet tincidunt, nunc nisl aliquam nunc,
                  eget aliquam nisl nunc vel nisl.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border-2 bg-gray-100 p-6">
            <div className="flex flex-row items-center gap-4 mb-4 ">
              <Image
                src={
                  "https://i.pinimg.com/736x/f8/a2/76/f8a276a5dde5ebded9755c2fdb457116.jpg"
                }
                alt={"profile3"}
                className="w-32 h-32 rounded-full"
                width={48}
                height={48}
              />
              <div>
                <p className="mb-1 font-bold">María García</p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  euismod, nunc ut laoreet tincidunt, nunc nisl aliquam nunc,
                  eget aliquam nisl nunc vel nisl.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* acordeon  */}
      <section className="mx-auto w-[calc(100%_-_48px)] max-w-[1820px] pb-[36px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px]">
        <div className="mb-7">
          <p className="mb-3 text-[0.76rem] font-bold uppercase tracking-[0.12em] text-[#687365]">
            ¿Necesitas ayuda?
          </p>
          <h2 className="m-0 text-[clamp(1.9rem,4vw,2.6rem)] tracking-[-0.05em]">
            Preguntas frecuentes
          </h2>
        </div>

        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-semibold marker:content-none">
              ¿Cómo puedo realizar una compra?
              <span
                className="text-2xl font-normal transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className=" pb-5 leading-7 ">
              Elige los productos que te interesan y sigue las instrucciones de
              compra. Pronto podrás completar el pago directamente desde la
              tienda.
            </p>
          </details>

          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-semibold marker:content-none">
              ¿Cuánto tarda el envío?
              <span
                className="text-2xl font-normal transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="  pb-5 leading-7 ">
              El tiempo de entrega dependerá de tu ubicación. Te mostraremos una
              estimación antes de confirmar tu pedido.
            </p>
          </details>

          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-semibold marker:content-none">
              ¿Puedo devolver un producto?
              <span
                className="text-2xl font-normal transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="  pb-5 leading-7 ">
              Sí. Consulta las condiciones de devolución o comunícate con
              nuestro equipo de atención al cliente.
            </p>
          </details>
        </div>
      </section>
    </main>
  );
}
