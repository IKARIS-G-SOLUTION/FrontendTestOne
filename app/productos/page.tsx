import ProductCard from "@/components/product-card";
import { products } from "@/lib/products";


export default function ProductsPage() {
  return (
    <main className="mx-auto w-[calc(100%_-_48px)] max-w-[1120px] flex-1 py-16 pb-[88px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px]">
      <div className="mb-[34px]">
        <p className="mb-3 text-[0.76rem] font-bold uppercase tracking-[0.12em] text-[#687365]">
          Nuestra selección
        </p>
        <h1 className="m-0 text-[clamp(1.9rem,4vw,2.6rem)] tracking-[-0.05em]">
          Todos los productos
        </h1>
        <p className="mt-3  ">
          Explora el catálogo y encuentra algo para ti.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-6 max-[720px]:grid-cols-2 max-[720px]:gap-x-[14px] max-[720px]:gap-y-5 max-[460px]:grid-cols-1">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </main>
  );
}
