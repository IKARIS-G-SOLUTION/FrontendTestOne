import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/product-card";
import { categorias } from "@/lib/categories";
import { products } from "@/lib/products";

export function generateStaticParams() {
  return categorias.map((category) => ({ slug: category.slug }));
}

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="mx-auto w-[calc(100%_-_48px)] max-w-[1120px] flex-1 py-16 pb-[88px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px]">
      <Suspense fallback={<CategoryPageSkeleton />}>
        <CategoryProducts params={params} />
      </Suspense>
    </main>
  );
}

async function CategoryProducts({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categorias.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter(
    (product) => product.category.slug === category.slug,
  );

  return (
    <>
      <div className="mb-[34px]">
        <Link
          className="mb-5 inline-block text-sm font-semibold  "
          href="/categoria"
        >
          ← Todas las categorías
        </Link>
        <p className="mb-3 text-[0.76rem] font-bold uppercase tracking-[0.12em] text-[#687365]">
          Categoría
        </p>
        <h1 className="m-0 flex items-center gap-3 text-[clamp(1.9rem,4vw,2.6rem)] tracking-[-0.05em] border-l-5 border-[rgb(94,234,212)] pl-5">
          <span aria-hidden="true">{category.emoji}</span>
          {category.name}
        </h1>
        <p className="mt-3  ">
          {categoryProducts.length > 0
            ? `Productos disponibles: ${categoryProducts.length}`
            : "Todavía no hay productos en esta categoría."}
        </p>
      </div>

      {categoryProducts.length > 0 && (
        <div className="grid grid-cols-3 gap-6 max-[720px]:grid-cols-2 max-[720px]:gap-x-[14px] max-[720px]:gap-y-5 max-[460px]:grid-cols-1">
          {categoryProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </>
  );
}

function CategoryPageSkeleton() {
  return (
    <div className="animate-pulse space-y-5" aria-label="Cargando categoría">
      <div className="h-4 w-36 rounded bg-gray-200" />
      <div className="h-10 w-2/3 rounded bg-gray-200" />
      <div className="h-5 w-48 rounded bg-gray-200" />
      <div className="grid grid-cols-3 gap-6 pt-5 max-[720px]:grid-cols-2 max-[460px]:grid-cols-1">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            className="min-h-[260px] animate-pulse rounded-[14px] bg-gray-200 max-[720px]:min-h-[200px]"
            key={index}
          />
        ))}
      </div>
    </div>
  );
}
