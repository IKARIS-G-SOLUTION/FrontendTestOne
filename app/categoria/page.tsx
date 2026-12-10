import { Suspense } from "react";
import CategoryCard from "@/components/category-card";
import { getCategories } from "@/services/category.service";

export default function CategoriaPage() {
  return (
    <main className="mx-auto w-[calc(100%_-_48px)] max-w-[1120px] flex-1 py-16 pb-[88px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px]">
      <Suspense fallback={<CategoryListSkeleton />}>
        <CategoryList />
      </Suspense>
    </main>
  );
}

async function CategoryList() {
  const categories = await getCategories();

  return (
    <>
      <div className="mb-[34px]">
        <p className="mb-3 text-[0.76rem] font-bold uppercase tracking-[0.12em] text-[#687365]">
          Nuestra selección
        </p>
        <h1 className="m-0 text-[clamp(1.9rem,4vw,2.6rem)] tracking-[-0.05em]">
          Todas las categorías
        </h1>
        <p className="mt-3">Explora el catálogo y encuentra algo para ti.</p>
      </div>
      {categories.length > 0 ? (
        <div className="grid grid-cols-3 gap-6 max-[720px]:grid-cols-2 max-[720px]:gap-x-[14px] max-[720px]:gap-y-5 max-[460px]:grid-cols-1">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-border p-6 text-muted-foreground">
          Todavía no hay categorías disponibles.
        </p>
      )}
    </>
  );
}

function CategoryListSkeleton() {
  return (
    <div className="grid animate-pulse grid-cols-3 gap-6 max-[720px]:grid-cols-2 max-[460px]:grid-cols-1">
      {Array.from({ length: 3 }, (_, index) => (
        <div className="min-h-[260px] rounded-[14px] bg-muted" key={index} />
      ))}
    </div>
  );
}
