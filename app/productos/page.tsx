import { Suspense } from "react";
import ProductCard from "@/components/product-card";
import { getProducts } from "@/services/product.service";

export default function ProductsPage() {
  return (
    <main className="mx-auto w-[calc(100%_-_48px)] max-w-[1520px] flex-1 py-16 pb-[88px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px]">
      <Suspense fallback={<ProductsSkeleton />}>
        <ProductsList />
      </Suspense>
    </main>
  );
}

async function ProductsList() {
  const products = await getProducts();

  return (
    <>
      <div className="mb-[34px]">
        <p className="mb-3 text-[0.76rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
          Nuestra selección
        </p>
        <h1 className="m-0 text-[clamp(1.9rem,4vw,2.6rem)] tracking-[-0.05em]">
          Todos los productos
        </h1>
        <p className="mt-3 text-muted-foreground">
          Explora el catálogo y encuentra algo para ti.
        </p>
      </div>

      {products.length === 0 ? (
        <p className="rounded-xl border border-border p-6 text-muted-foreground">
          Todavía no hay productos disponibles.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </>
  );
}

function ProductsSkeleton() {
  return (
    <div className="grid animate-pulse grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }, (_, index) => (
        <div
          className="min-h-[320px] rounded-2xl bg-muted"
          key={index}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
