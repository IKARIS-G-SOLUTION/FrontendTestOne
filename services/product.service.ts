
import { apiGet } from "./api";
import type { Product } from "@/types/product";
import { cache } from "react";

export const getProducts = cache(async (): Promise<Product[]> => {
  return apiGet<Product[]>("/products");
});

export async function getProductById(id: string): Promise<Product> {
  return apiGet<Product>(`/products/${id}`);
}
