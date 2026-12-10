import Link from "next/link";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      className="group min-w-0"
      href={`/productos/${product.slug}`}
      aria-label={`Ver ${product.name}`}
    >
      <div
        className="relative grid min-h-[260px] place-items-center overflow-hidden rounded-[14px] max-[720px]:min-h-[200px] max-[460px]:min-h-[250px]"
        style={{ background: product.color }}
      >
        {product.badge && (
          <span className="absolute left-[14px] top-[14px] rounded-full bg-white/85 px-[10px] py-[7px] text-[0.72rem] font-bold text-gray-950">
            {product.badge}
          </span>
        )}
        <span
          className="text-[5rem] drop-shadow-[0_12px_12px_rgb(0_0_0_/_10%)] transition-transform duration-200 group-hover:scale-[1.08] group-hover:rotate-[-3deg]"
          aria-hidden="true"
        >
          {product.emoji}
        </span>
      </div>
      <div className="flex items-start justify-between gap-3 px-[2px] pt-[15px]">
        <div>
          <p className="mb-[5px] text-[0.82rem] text-[var(--muted)] text-gray-950 dark:text-white">
            {product.category.name}
          </p>
          <h2 className="m-0 text-base font-bold">{product.name}</h2>
        </div>
        <p className="m-0 mt-0.5 whitespace-nowrap text-[0.95rem] font-bold">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}
