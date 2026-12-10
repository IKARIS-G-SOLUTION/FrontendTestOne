import type { Category } from "@/types/category";

export type Product = {
  _id: string;
  slug: string;
  name: string;
  category: Category;
  marca: string;
  description: string;
  price: number;
  descontformayor: number;
  stock: number;
  emoji: string;
  color: string;
  badge?: string;
};
