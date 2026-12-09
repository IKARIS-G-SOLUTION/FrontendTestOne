export type Category = {
    slug: string;
    id: number;
    name: string;
    color: string;
    emoji: string;
    badge?: string;
}

export const categorias:Category[]=[
    {
        slug: "category-number-1",
        id:123,
        name: "Categoria numero 1",
        color: "#CBD5E1",
        emoji: "🌍",
        badge: "lo mas visto",
        
    },
    {
        slug: "category-number-2",
        id:312,
        name: "Categoria numero 2",
        color: "#CBD5E1",
        emoji: "🌅",
        badge: "recomendado",
    },
    {
        slug: "category-number-3",
        id:231,
        name: "Categoria numero 3",
        color: "#CBD5E1",
        emoji: "🎶",
    },
    {
        slug: "category-number-4",
        id:321,
        name: "Categoria numero 4",
        color: "#CBD5E1",
        emoji: "👔",
    },
    {
        slug: "category-number-5",
        id:213,
        name: "Categoria numero 5",
        color: "#CBD5E1",
        emoji: "🌍",
    },
]