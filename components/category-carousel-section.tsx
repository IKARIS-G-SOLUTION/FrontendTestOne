import CategoryCarousel from "@/components/category-carousel";
import { getCategories } from "@/services/category.service";

export default async function CategoryCarouselSection() {
  const categories = await getCategories();
  return <CategoryCarousel categories={categories} />;
}
