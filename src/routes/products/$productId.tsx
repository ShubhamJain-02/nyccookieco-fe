import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ProductDetails } from "@/components/storefront/product-details";
import { ProductCard } from "@/components/storefront/product-card";
import { getProduct, getRelatedProducts } from "@/lib/products";

export const Route = createFileRoute("/products/$productId")({
  loader: ({ params }) => {
    const product = getProduct(params.productId);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.product.name} | NYC Cookie Company` : "Product | NYC Cookie Company" },
      {
        name: "description",
        content: loaderData?.product.description ?? "Shop cookies, brownies and gift tins from NYC Cookie Company.",
      },
      { property: "og:title", content: loaderData?.product.name ?? "NYC Cookie Company" },
      { property: "og:description", content: loaderData?.product.description ?? "Big cookies. Brownies. Little moments of happiness." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const relatedProducts = getRelatedProducts(product);

  return (
    <main className="bg-cream pb-24 md:pb-0">
      <ProductDetails key={product.id} product={product} />
      <section className="bg-cream px-4 py-16 text-ink sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-[1600px]">
          <p className="text-xs font-bold tracking-[0.18em] text-burgundy">KEEP THE GOOD THING GOING</p>
          <h2 className="mt-3 font-display text-6xl leading-none tracking-tight sm:text-7xl">YOU MAY ALSO LIKE</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function ProductNotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center bg-cream px-4 py-20 text-center text-ink">
      <div>
        <p className="font-display text-8xl text-burgundy">404</p>
        <h1 className="mt-4 font-display text-5xl">THIS COOKIE GOT AWAY.</h1>
        <p className="mt-4 text-sm text-chocolate">The product you’re looking for isn’t on this shelf.</p>
        <Link to="/" hash="shop" className="mt-8 inline-flex min-h-12 items-center border border-ink bg-ink px-6 py-3 text-xs font-bold tracking-[0.14em] text-cream">
          BACK TO THE GOOD STUFF
        </Link>
      </div>
    </main>
  );
}

function ProductError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <main className="grid min-h-[70vh] place-items-center bg-cream px-4 py-20 text-center text-ink">
      <div>
        <h1 className="font-display text-5xl">THE OVEN DOOR STUCK.</h1>
        <p className="mt-4 text-sm text-chocolate">This product page didn’t load. Try heading back to the shop.</p>
        <Link to="/" hash="shop" className="mt-8 inline-flex min-h-12 items-center border border-ink bg-ink px-6 py-3 text-xs font-bold tracking-[0.14em] text-cream">
          BACK TO THE SHOP
        </Link>
      </div>
    </main>
  );
}
