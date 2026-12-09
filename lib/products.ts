import { categorias, type Category } from "@/lib/categories";

export type Product = {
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

export const products: Product[] = [
  {
    slug: "producto-num1",
    name: "Nombre Producto test 1",
    category: categorias[0],
    marca: "marca x",
    description: "Descripcion breve o media para el usuario.",
    price: 12.34,
    stock: 32,
    descontformayor: 2,
    emoji: "🖥️",
    color: "#CBD5E1",
    badge: "Popular",
  },
  {
    slug: "producto-num2",
    name: "Nombre Producto test 2",
    category: categorias[1],
    marca: "marca x",
    description: "Descripcion breve o media para el usuario.",
    price: 23.45,
    stock: 32,
    descontformayor: 2,
    emoji: "💻",
    color: "#CBD5E1",
    badge: "Popular",
  },
  {
    slug: "producto-num3",
    name: "Nombre Producto test 3",
    category: categorias[2],
    marca: "marca x",
    description: "Descripcion breve o media para el usuario.",
    price: 32.45,
    stock: 12,
    descontformayor: 2,
    emoji: "🖱️",
    color: "#CBD5E1",
    badge: "Nuevo",
  },
  {
    slug: "producto-num4",
    name: "Nombre Producto test 4",
    category: categorias[3],
    marca: "marca x",
    description: "Descripcion breve o media para el usuario",
    price: 24.43,
    stock: 23,
    descontformayor: 2,
    emoji: "📱",
    color: "#CBD5E1",
  },
  {
    slug: "producto-num5",
    name: "Nombre producto test 5",
    category: categorias[4],
    marca: "marca x",
    description: "Descripcion breve o media para el usuario",
    price: 14,
    stock: 22,
    descontformayor: 2,
    emoji: "🖨️",
    color: "#CBD5E1",
  },
  {
    slug: "producto-num6",
    name: "Nombre producto test 6",
    category: categorias[0],
    marca: "marca x",
    description: "Descripcion breve o media para el usuario",
    price: 26,
    stock: 33,
    descontformayor: 2,
    emoji: "⌨️",
    color: "#CBD5E1",
  },
];
