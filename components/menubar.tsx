import Link from "next/link";
import { getCategories } from "@/services/category.service";

export default async function MenuBar() {
  const categories = await getCategories();

  return (
    <nav
      className="flex w-full justify-center overflow-x-auto bg-[rgb(94,234,212)] text-gray-600"
      aria-label="Categorías"
    >
      <div className="flex min-w-max justify-center gap-2 font-bold">
        {categories.map((category) => (
          <Link
            className="rounded-md p-2 hover:bg-[rgba(13,148,137,0.23)] hover:text-gray-950"
            href={`/categoria/${category.slug}`}
            key={category.slug}
          >
            {category.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
