This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Backend API

Product data is fetched on the server through `services/product.service.ts`.
Create a `.env.local` file in the project root and set the base URL of the
backend:

```env
API_URL=http://localhost:YOUR_BACKEND_PORT
```

Replace `YOUR_BACKEND_PORT` with the port used by your backend. The backend
must expose `GET /products` and return a JSON array matching
`types/product.ts`. Each product needs a unique `slug`; product IDs are read
from `_id`, and `category` must include its `slug`, `name`, `id`, `color`, and
`emoji`. The category listing, category navigation, and product filters are
derived from the populated `category` objects in the products response. This
means categories without any products are not listed until the backend exposes
a separate categories endpoint.

`API_URL` is server-side only; do not rename it to `NEXT_PUBLIC_API_URL` or put
secrets in frontend code. `.env.local` is ignored by Git.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
