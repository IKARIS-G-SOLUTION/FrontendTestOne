import { getProducts } from "@/services/product.service";
import type { Category } from "@/types/category";

export async function getCategories(): Promise<Category[]> {
  const products = await getProducts();
  const categoriesBySlug = new Map<string, Category>();

  for (const product of products) {
    categoriesBySlug.set(product.category.slug, product.category);
  }

  return Array.from(categoriesBySlug.values());
}
