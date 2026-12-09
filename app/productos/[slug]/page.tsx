import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/product-card";
import { products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="mx-auto w-[calc(100%_-_48px)] max-w-[1280px] flex-1 py-10 pb-20 max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px] max-[720px]:py-7">
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ProductDetails params={params} />
      </Suspense>
    </main>
  );
}

async function ProductDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter(
      (item) =>
        item.slug !== product.slug &&
        item.category.slug === product.category.slug,
    )
    .slice(0, 3);

  return (
    <>
      <nav
        className="mb-8 flex flex-wrap items-center gap-2 text-sm text-[var(--muted-foreground)]"
        aria-label="Ruta de navegación"
      >
        <Link className="hover:text-primary" href="/">
          Inicio
        </Link>
        <span aria-hidden="true">/</span>
        <Link className="hover:text-primary" href="/productos">
          Productos
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          className="hover:text-primary"
          href={`/categoria/${product.category.slug}`}
        >
          {product.category.name}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-foreground" aria-current="page">
          {product.name}
        </span>
      </nav>

      <section className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div
          className="relative grid min-h-[520px] place-items-center overflow-hidden rounded-3xl border border-border max-[720px]:min-h-[360px]"
          style={{ backgroundColor: product.color }}
          role="img"
          aria-label={`Imagen de muestra de ${product.name}`}
        >
          {product.badge && (
            <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm">
              {product.badge}
            </span>
          )}
          <span
            className="select-none text-[10rem] drop-shadow-[0_20px_20px_rgb(0_0_0_/_12%)] max-[720px]:text-[7rem]"
            aria-hidden="true"
          >
            {product.emoji}
          </span>
          <p className="absolute bottom-5 left-0 right-0 m-0 text-center text-xs font-medium uppercase tracking-[0.18em] text-slate-600/75">
            Imagen de producto
          </p>
        </div>

        <div className="py-2">
          <Link
            className="inline-flex rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-accent"
            href={`/categoria/${product.category.slug}`}
          >
            {product.category.name}
          </Link>

          <p className="mb-2 mt-6 text-sm font-medium text-muted-foreground">
            {product.marca}
          </p>
          <h1 className="m-0 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
            {product.name}
          </h1>
          <p className="mb-0 mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
            {product.description}
          </p>

          <div className="mt-8 border-y border-border py-6">
            <p className="m-0 text-3xl font-bold tracking-tight text-foreground">
              ${product.price.toFixed(2)} ( S/.
              {(product.price * 3.48 + product.price * 3.48 * 0.18).toFixed(
                2,
              )}{" "}
              )
            </p>
            <p className="mb-0 mt-2 text-sm text-muted-foreground">
              Precio en dólares estadounidenses
            </p>
            {product.descontformayor > 0 && (
              <p className="mb-0 mt-4 inline-flex rounded-lg bg-accent px-3 py-2 text-sm font-medium text-accent-foreground">
                {product.descontformayor}% de descuento por compra mayorista
              </p>
            )}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <span
              className={`size-2.5 rounded-full ${
                product.stock > 0 ? "bg-success" : "bg-destructive"
              }`}
              aria-hidden="true"
            />
            <p className="m-0 text-sm font-semibold">
              {product.stock > 0
                ? `Disponible: ${product.stock} unidades`
                : "Producto agotado"}
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 rounded-2xl bg-muted/60 p-5 text-sm">
            <div>
              <dt className="text-muted-foreground">Marca</dt>
              <dd className="mb-0 mt-1 font-semibold text-foreground">
                {product.marca}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Categoría</dt>
              <dd className="mb-0 mt-1 font-semibold text-foreground">
                {product.category.name}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-muted-foreground">Código del producto</dt>
              <dd className="mb-0 mt-1 font-mono text-foreground">
                {product.slug}
              </dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={`https://wa.me/51987654321?text=Hola, me interesan los productos de ${product.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full border border-border px-6 text-lg font-semibold bg-green-400 text-white transition-transform duration-150 hover:-translate-y-0.5"
            >
              <svg
                className="w-10 h-10  text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  fill="currentColor"
                  fillRule="evenodd"
                  d="M12 4a8 8 0 0 0-6.895 12.06l.569.718-.697 2.359 2.32-.648.379.243A8 8 0 1 0 12 4ZM2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10a9.96 9.96 0 0 1-5.016-1.347l-4.948 1.382 1.426-4.829-.006-.007-.033-.055A9.958 9.958 0 0 1 2 12Z"
                  clipRule="evenodd"
                />
                <path
                  fill="currentColor"
                  d="M16.735 13.492c-.038-.018-1.497-.736-1.756-.83a1.008 1.008 0 0 0-.34-.075c-.196 0-.362.098-.49.291-.146.217-.587.732-.723.886-.018.02-.042.045-.057.045-.013 0-.239-.093-.307-.123-1.564-.68-2.751-2.313-2.914-2.589-.023-.04-.024-.057-.024-.057.005-.021.058-.074.085-.101.08-.079.166-.182.249-.283l.117-.14c.121-.14.175-.25.237-.375l.033-.066a.68.68 0 0 0-.02-.64c-.034-.069-.65-1.555-.715-1.711-.158-.377-.366-.552-.655-.552-.027 0 0 0-.112.005-.137.005-.883.104-1.213.311-.35.22-.94.924-.94 2.16 0 1.112.705 2.162 1.008 2.561l.041.06c1.161 1.695 2.608 2.951 4.074 3.537 1.412.564 2.081.63 2.461.63.16 0 .288-.013.4-.024l.072-.007c.488-.043 1.56-.599 1.804-1.276.192-.534.243-1.117.115-1.329-.088-.144-.239-.216-.43-.308Z"
                />
              </svg>

              <p>
                Haz Click para cotizar por <strong>Whattsapp</strong>
              </p>
            </Link>

            <Link
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              href="/productos"
            >
              Seguir explorando
            </Link>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="mt-20 border-t border-border pt-12">
          <div className="mb-7 flex items-end justify-between gap-5">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
                También te puede interesar
              </p>
              <h2 className="m-0 text-2xl font-bold tracking-tight sm:text-3xl">
                Más de {product.category.name}
              </h2>
            </div>
            <Link
              className="text-sm font-semibold text-primary hover:underline"
              href={`/categoria/${product.category.slug}`}
            >
              Ver categoría <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-6 max-[720px]:grid-cols-2 max-[720px]:gap-x-[14px] max-[720px]:gap-y-5 max-[460px]:grid-cols-1">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.slug} product={relatedProduct} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function ProductDetailsSkeleton() {
  return (
    <div className="grid animate-pulse gap-12 lg:grid-cols-2">
      <div className="min-h-[520px] rounded-3xl bg-muted max-[720px]:min-h-[360px]" />
      <div className="space-y-5 py-2">
        <div className="h-7 w-32 rounded-full bg-muted" />
        <div className="h-4 w-24 rounded bg-muted" />
        <div className="h-12 w-3/4 rounded bg-muted" />
        <div className="h-20 rounded bg-muted" />
        <div className="h-24 rounded bg-muted" />
        <div className="h-28 rounded-2xl bg-muted" />
      </div>
    </div>
  );
}
