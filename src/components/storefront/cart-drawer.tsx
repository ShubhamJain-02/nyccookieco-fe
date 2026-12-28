import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/components/storefront/cart-context";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { formatPrice } from "@/lib/products";

export function CartDrawer() {
  const {
    lines,
    itemCount,
    subtotal,
    deliveryFee,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeLine,
  } = useCart();

  return (
    <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 border-l border-ink bg-cream p-0 text-ink sm:max-w-md">
        <SheetHeader className="border-b border-ink p-5 text-left sm:p-6">
          <SheetTitle className="font-display text-5xl leading-none tracking-tight text-ink">YOUR BAG</SheetTitle>
          <SheetDescription className="text-chocolate">
            {itemCount === 0 ? "A little empty. Very fixable." : `${itemCount} good ${itemCount === 1 ? "thing" : "things"} inside.`}
          </SheetDescription>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 py-16 text-center">
            <ShoppingBag className="size-12 text-burgundy" strokeWidth={1.25} aria-hidden="true" />
            <h3 className="mt-6 font-display text-4xl">NOTHING IN HERE. YET.</h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-chocolate">
              Start with a tin, add a brownie, and suddenly it’s a very good day.
            </p>
            <SheetClose asChild>
              <Link
                to="/"
                hash="shop"
                className="mt-8 inline-flex min-h-12 items-center justify-center border border-ink bg-ink px-6 py-3 text-xs font-bold tracking-[0.14em] text-cream"
              >
                SHOP THE GOOD STUFF
              </Link>
            </SheetClose>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto">
              {lines.map((line) => (
                <article key={line.key} className="grid grid-cols-[92px_minmax(0,1fr)] gap-4 border-b border-ink/25 p-5">
                  <Link to="/products/$productId" params={{ productId: line.product.id }} onClick={() => setCartOpen(false)}>
                    <img
                      src={line.product.image}
                      alt={line.product.imageAlt}
                      width={184}
                      height={184}
                      className="aspect-square w-full border border-ink object-cover"
                    />
                  </Link>
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-display text-2xl leading-none">{line.product.name}</h3>
                        <p className="mt-1 text-xs text-chocolate">
                          {line.variant.label} · {line.variant.weight}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeLine(line.key)}
                        className="grid size-8 shrink-0 place-items-center text-burgundy transition-colors hover:bg-burgundy hover:text-cream"
                        aria-label={`Remove ${line.product.name}`}
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-ink">
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.key, line.quantity - 1)}
                          className="grid size-9 place-items-center transition-colors hover:bg-butter"
                          aria-label={`Decrease ${line.product.name} quantity`}
                        >
                          <Minus className="size-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-8 text-center text-sm font-bold" aria-live="polite">{line.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.key, line.quantity + 1)}
                          className="grid size-9 place-items-center transition-colors hover:bg-butter"
                          aria-label={`Increase ${line.product.name} quantity`}
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-sm font-bold">{formatPrice(line.variant.price * line.quantity)}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="border-t border-ink bg-butter p-5 sm:p-6">
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt>Subtotal</dt>
                  <dd className="font-bold">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Delivery</dt>
                  <dd className="font-bold">{deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-ink pt-3 text-base font-bold">
                  <dt>Total</dt>
                  <dd>{formatPrice(subtotal + deliveryFee)}</dd>
                </div>
              </dl>
              {subtotal < 1499 ? (
                <p className="mt-3 text-xs text-chocolate">Add {formatPrice(1499 - subtotal)} more for free delivery.</p>
              ) : null}
              <SheetClose asChild>
                <Link
                  to="/checkout"
                  className="mt-5 inline-flex min-h-13 w-full items-center justify-center border border-ink bg-burgundy px-6 py-4 text-xs font-bold tracking-[0.14em] text-cream transition-colors hover:bg-ink"
                >
                  CHECKOUT · {formatPrice(subtotal + deliveryFee)}
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link to="/" hash="shop" className="mt-3 inline-flex min-h-10 w-full items-center justify-center text-xs font-bold tracking-[0.12em] underline underline-offset-4">
                  CONTINUE SHOPPING
                </Link>
              </SheetClose>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
