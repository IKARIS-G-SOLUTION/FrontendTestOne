import Link from "next/link";
import ProductCard from "@/components/product-card";
import { getProducts } from "@/services/product.service";

export async function WeeklyProductsSection() {
  const products = await getProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <section className="w-full">
      <div className="mb-7 flex items-end justify-between gap-5">
        <div>
          <p className="mb-3 text-[0.76rem] font-bold uppercase tracking-[0.12em] text-[#687365]">
            Hechos para ti
          </p>
          <h2 className="m-0 text-[clamp(1.9rem,4vw,2.6rem)] tracking-[-0.05em]">
            Lo más vendido de la semana
          </h2>
        </div>
        <Link
          className="pb-[5px] text-[0.94rem] font-bold hover:text-[var(--foreground)]"
          href="/productos"
        >
          Ver todo <span className="ml-[5px]" aria-hidden="true">→</span>
        </Link>
      </div>
      {featuredProducts.length > 0 ? (
        <div className="grid grid-cols-4 gap-6 max-[720px]:grid-cols-2 max-[720px]:gap-x-[14px] max-[720px]:gap-y-5 max-[460px]:grid-cols-1">
          {featuredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-border p-6 text-muted-foreground">
          Todavía no hay productos disponibles.
        </p>
      )}
    </section>
  );
}

export async function CategoryProductsSections() {
  const products = await getProducts();
  const sections = [
    {
      slug: "category-number-2",
      title: "Categoría número 2 (Lavadoras)",
    },
    {
      slug: "category-number-3",
      title: "Categoría número 3 (Televisores)",
    },
    {
      slug: "category-number-1",
      title: "Categoría número 1 (Climatización y termas)",
    },
  ];

  return (
    <div className="space-y-10">
      {sections.map((section) => {
        const categoryProducts = products
          .filter((product) => product.category.slug === section.slug)
          .slice(0, 4);

        return (
          <section className="w-full" key={section.slug}>
            <div className="mb-7 flex items-end justify-between gap-5">
              <h2 className="m-0 border-l-5 border-[rgb(94,234,212)] pl-5 text-[clamp(1.9rem,4vw,2.6rem)] tracking-[-0.05em]">
                {section.title}
              </h2>
              <Link
                className="shrink-0 pb-[5px] text-[0.94rem] font-bold hover:text-[var(--foreground)]"
                href={`/categoria/${section.slug}`}
              >
                Ver todo <span className="ml-[5px]" aria-hidden="true">→</span>
              </Link>
            </div>
            {categoryProducts.length > 0 ? (
              <div className="grid grid-cols-4 gap-6 max-[720px]:grid-cols-2 max-[720px]:gap-x-[14px] max-[720px]:gap-y-5 max-[460px]:grid-cols-1">
                {categoryProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <p className="rounded-xl border border-border p-6 text-muted-foreground">
                Todavía no hay productos en esta categoría.
              </p>
            )}
          </section>
        );
      })}
    </div>
  );
}

export function ProductSectionsSkeleton() {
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
