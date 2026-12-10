import Link from "next/link";
import type { Category } from "@/types/category";

type CategoryCardProps = {
  category: Category;
};
export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link className="group block w-full min-w-0" href={`/categoria/${category.slug}`} aria-label={`Ver ${category.name}`} >
      {/* card */}
      <div className="relative flex min-h-[260px] flex-col items-center justify-center gap-2 overflow-hidden rounded-[14px] max-[720px]:min-h-[200px] max-[460px]:min-h-[250px]" style={{ background: category.color }} >

        {category.badge && (
          <span className="absolute left-[14px] top-[14px] rounded-full bg-white/85 px-[10px] py-[7px] text-[0.72rem] font-bold text-gray-950">
            {category.badge}
          </span>
        )}

        <span
          className="text-[5rem] drop-shadow-[0_12px_12px_rgb(0_0_0_/_10%)] transition-transform duration-200 group-hover:scale-[1.08] group-hover:rotate-[-3deg] "
          aria-hidden="true" >
          {category.emoji}
        </span>

        <div className="flex items-start justify-between gap-3 px-[2px] pt-[5px] ">
          <h2 className="m-0 text-2xl font-bold">{category.name}</h2>
        </div>
      </div>
    </Link>
  );
}
