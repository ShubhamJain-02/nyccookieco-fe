import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/components/storefront/cart-context";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const { addLine } = useCart();
  const [added, setAdded] = useState(false);
  const defaultVariant = product.variants[0];

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1400);
    return () => window.clearTimeout(timer);
  }, [added]);

  if (!defaultVariant) return null;

  return (
    <motion.article
      className="group flex h-full w-full flex-col border border-ink bg-cream text-ink"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <Link
        to="/products/$productId"
        params={{ productId: product.id }}
        className="relative block overflow-hidden border-b border-ink"
        aria-label={`View ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          width={1200}
          height={900}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
        />
        {product.badge ? (
          <span className="absolute left-0 top-0 border-b border-r border-ink bg-butter px-3 py-2 text-[0.65rem] font-bold tracking-[0.14em] text-ink">
            {product.badge}
          </span>
        ) : null}
        <span className="absolute bottom-3 right-3 grid size-9 place-items-center border border-ink bg-cream transition-colors group-hover:bg-butter">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-2xl leading-[0.95] tracking-tight sm:text-3xl">
              {product.name}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-chocolate sm:text-sm">
              {product.description}
            </p>
          </div>
          <p className="shrink-0 text-sm font-bold">{formatPrice(defaultVariant.price)}</p>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink/25 pt-3 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-chocolate">
          <span>{defaultVariant.label}</span>
          <span>{defaultVariant.weight}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            addLine(product.id, defaultVariant.id);
            setAdded(true);
          }}
          className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 border border-ink bg-ink px-4 py-3 text-xs font-bold tracking-[0.14em] text-cream transition-colors hover:bg-burgundy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
          aria-label={`Quick add ${product.name} to bag`}
        >
          {added ? <Check className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
          {added ? "ADDED TO BAG" : "QUICK ADD"}
        </button>
      </div>
    </motion.article>
  );
}
