import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/storefront/product-card";
import type { Category, Product } from "@/lib/products";
import { cn } from "@/lib/utils";

const themeClasses: Record<Category["theme"], string> = {
  cream: "bg-cream text-ink",
  burgundy: "bg-burgundy text-cream",
  butter: "bg-butter text-ink",
  chocolate: "bg-chocolate text-cream",
};

export function CategoryCarousel({ category, products }: { category: Category; products: Product[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function updateActiveIndex() {
    const scroller = scrollerRef.current;
    const firstCard = scroller?.firstElementChild;
    if (!scroller || !firstCard) return;
    const gap = Number.parseFloat(window.getComputedStyle(scroller).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    setActiveIndex(Math.max(0, Math.min(products.length - 1, Math.round(scroller.scrollLeft / step))));
  }

  function scrollByDirection(direction: -1 | 1) {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollBy({ left: direction * scroller.clientWidth * 0.82, behavior: "smooth" });
  }

  function scrollToIndex(index: number) {
    const scroller = scrollerRef.current;
    const card = scroller?.children[index];
    if (!(card instanceof HTMLElement)) return;
    scroller?.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
  }

  return (
    <section className={cn("overflow-hidden border-b border-ink py-14 sm:py-20", themeClasses[category.theme])}>
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-8 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 sm:mb-10"
        >
          <div className="min-w-0">
            <p className="mb-3 text-[0.65rem] font-bold tracking-[0.18em] sm:text-xs">{category.kicker}</p>
            <h2 className="font-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.78] tracking-[-0.04em]">
              {category.name}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed opacity-80 sm:text-base">
              {category.description}
            </p>
          </div>
          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              onClick={() => scrollByDirection(-1)}
              disabled={activeIndex === 0}
              className="grid size-12 place-items-center border border-current transition-colors hover:bg-butter hover:text-ink disabled:opacity-30"
              aria-label={`Previous ${category.name} products`}
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection(1)}
              disabled={activeIndex >= products.length - 1}
              className="grid size-12 place-items-center border border-current transition-colors hover:bg-butter hover:text-ink disabled:opacity-30"
              aria-label={`Next ${category.name} products`}
            >
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>

      <div
        ref={scrollerRef}
        onScroll={updateActiveIndex}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-5 [scrollbar-width:none] sm:gap-6 sm:px-6 lg:px-10 [&::-webkit-scrollbar]:hidden"
        aria-label={`${category.name} product carousel`}
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[78%] max-w-[22rem] shrink-0 snap-start sm:w-[46%] lg:w-[31%] xl:w-[23.5%]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-center gap-2 px-4" aria-label={`${category.name} carousel pages`}>
        {products.map((product, index) => (
          <button
            key={product.id}
            type="button"
            onClick={() => scrollToIndex(index)}
            className="group grid min-h-8 min-w-8 place-items-center"
            aria-label={`Show ${product.name}`}
            aria-current={activeIndex === index ? "true" : undefined}
          >
            <span
              className={cn(
                "block h-1.5 border border-current transition-all",
                activeIndex === index ? "w-8 bg-current" : "w-3 group-hover:w-5",
              )}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
