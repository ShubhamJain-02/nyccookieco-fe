import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/components/storefront/cart-context";
import { formatPrice, type Product } from "@/lib/products";

export function ProductDetails({ product }: { product: Product }) {
  const { addLine } = useCart();
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const selectedVariant = product.variants.find((variant) => variant.id === selectedVariantId) ?? product.variants[0];

  if (!selectedVariant) return null;

  return (
    <section className="border-b border-ink bg-cream text-ink">
      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative border-b border-ink bg-burgundy p-4 sm:p-8 lg:border-b-0 lg:border-r lg:p-12">
          <img
            src={product.image}
            alt={product.imageAlt}
            width={1200}
            height={900}
            fetchPriority="high"
            className="aspect-[4/3] w-full border border-ink object-cover"
          />
          {product.badge ? (
            <span className="absolute left-7 top-7 border border-ink bg-butter px-3 py-2 text-[0.65rem] font-bold tracking-[0.14em] text-ink sm:left-11 sm:top-11 lg:left-15 lg:top-15">
              {product.badge}
            </span>
          ) : null}
        </div>

        <div className="px-4 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          <Link to="/" hash="shop" className="text-xs font-bold tracking-[0.14em] text-burgundy underline underline-offset-4">
            ← BACK TO THE GOOD STUFF
          </Link>
          <h1 className="mt-8 font-display text-[clamp(3.8rem,7vw,7rem)] leading-[0.78] tracking-[-0.05em]">
            {product.name}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-chocolate">{product.longDescription}</p>
          <p className="mt-6 font-display text-4xl">{formatPrice(selectedVariant.price)}</p>

          <fieldset className="mt-8">
            <legend className="text-xs font-bold tracking-[0.15em]">PICK YOUR SIZE</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  aria-pressed={selectedVariant.id === variant.id}
                  className={`min-h-16 border border-ink px-4 py-3 text-left transition-colors ${selectedVariant.id === variant.id ? "bg-butter" : "bg-cream hover:bg-butter/40"}`}
                >
                  <span className="block text-sm font-bold">{variant.label}</span>
                  <span className="mt-1 block text-xs text-chocolate">{variant.weight} · {formatPrice(variant.price)}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 flex items-center justify-between gap-4 border-y border-ink py-4">
            <span className="text-xs font-bold tracking-[0.15em]">QUANTITY</span>
            <div className="inline-flex items-center border border-ink">
              <button
                type="button"
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                className="grid size-11 place-items-center hover:bg-butter"
                aria-label="Decrease quantity"
              >
                <Minus className="size-4" aria-hidden="true" />
              </button>
              <span className="min-w-10 text-center font-bold" aria-live="polite">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((current) => Math.min(20, current + 1))}
                className="grid size-11 place-items-center hover:bg-butter"
                aria-label="Increase quantity"
              >
                <Plus className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => addLine(product.id, selectedVariant.id, quantity)}
            className="mt-8 hidden min-h-14 w-full items-center justify-center gap-3 border border-ink bg-burgundy px-6 py-4 text-xs font-bold tracking-[0.14em] text-cream transition-colors hover:bg-ink md:inline-flex"
          >
            <ShoppingBag className="size-4" aria-hidden="true" /> ADD TO BAG · {formatPrice(selectedVariant.price * quantity)}
          </button>

          <div className="mt-8 space-y-3">
            <details className="group border border-ink bg-cream">
              <summary className="cursor-pointer px-4 py-4 text-xs font-bold tracking-[0.13em]">INGREDIENTS</summary>
              <p className="border-t border-ink/25 px-4 py-4 text-sm leading-relaxed text-chocolate">{product.ingredients}</p>
            </details>
            <details className="group border border-ink bg-cream">
              <summary className="cursor-pointer px-4 py-4 text-xs font-bold tracking-[0.13em]">ALLERGEN INFORMATION</summary>
              <p className="border-t border-ink/25 px-4 py-4 text-sm leading-relaxed text-chocolate">{product.allergens}</p>
            </details>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 border-t border-ink bg-butter p-3 md:hidden">
        <div className="min-w-0">
          <p className="text-[0.65rem] font-bold tracking-[0.1em]">{selectedVariant.label}</p>
          <p className="font-display text-2xl leading-none">{formatPrice(selectedVariant.price * quantity)}</p>
        </div>
        <button
          type="button"
          onClick={() => addLine(product.id, selectedVariant.id, quantity)}
          className="inline-flex min-h-12 items-center justify-center gap-2 border border-ink bg-burgundy px-4 py-3 text-xs font-bold tracking-[0.12em] text-cream"
        >
          <ShoppingBag className="size-4" aria-hidden="true" /> ADD TO BAG
        </button>
      </div>
    </section>
  );
}
