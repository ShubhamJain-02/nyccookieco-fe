import { createFileRoute } from "@tanstack/react-router";
import { CategoryCarousel } from "@/components/storefront/category-carousel";
import { Hero } from "@/components/storefront/hero";
import { Bestsellers, BrandStatement, InstagramGallery } from "@/components/storefront/home-sections";
import { categories, getProductsByCategory } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NYC Cookie Company | Big Cookies. Big Mood." },
      {
        name: "description",
        content: "Shop thick cookies, fudgy brownie tins and gift-ready treats from NYC Cookie Company.",
      },
      { property: "og:title", content: "NYC Cookie Company | Big Cookies. Big Mood." },
      { property: "og:description", content: "Big cookies. Brownies. Little moments of happiness." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      <Hero />
      <div id="shop" className="scroll-mt-20">
        {categories.map((category) => (
          <CategoryCarousel
            key={category.id}
            category={category}
            products={getProductsByCategory(category.id)}
          />
        ))}
      </div>
      <BrandStatement />
      <Bestsellers />
      <InstagramGallery />
    </main>
  );
}
