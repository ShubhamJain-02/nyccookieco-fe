import { useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, LockKeyhole, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/storefront/cart-context";
import { formatPrice } from "@/lib/products";
import { validateCheckout, type CheckoutDetails, type CheckoutErrors } from "@/lib/checkout";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout | NYC Cookie Company" },
      { name: "description", content: "Review your NYC Cookie Company order and delivery details." },
      { property: "og:title", content: "Checkout | NYC Cookie Company" },
      { property: "og:description", content: "Your cookies are almost ready for their big moment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});

const inputClass = "mt-2 min-h-12 w-full border border-ink bg-cream px-4 py-3 text-sm text-ink placeholder:text-chocolate/50 focus:outline-2 focus:outline-burgundy";

function CheckoutPage() {
  const { lines, subtotal, deliveryFee } = useCart();
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [review, setReview] = useState<CheckoutDetails | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: keyof CheckoutDetails) => String(form.get(key) ?? "").trim();
    const details: CheckoutDetails = {
      name: value("name"),
      phone: value("phone"),
      email: value("email"),
      address: value("address"),
      pincode: value("pincode"),
      instructions: value("instructions"),
    };
    const nextErrors = validateCheckout(details);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setReview(details);
  }

  if (review) {
    return (
      <main className="bg-cream px-4 py-12 text-ink sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-bold tracking-[0.18em] text-burgundy">ONE LAST LOOK</p>
          <h1 className="mt-4 font-display text-[clamp(4rem,8vw,7rem)] leading-[0.8] tracking-[-0.04em]">ORDER REVIEW</h1>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
            <section className="border border-ink bg-cream p-5 sm:p-8" aria-labelledby="delivery-review-title">
              <h2 id="delivery-review-title" className="font-display text-4xl">DELIVERY DETAILS</h2>
              <dl className="mt-6 space-y-4 text-sm">
                <div><dt className="font-bold">Name</dt><dd className="mt-1 text-chocolate">{review.name}</dd></div>
                <div><dt className="font-bold">Contact</dt><dd className="mt-1 text-chocolate">{review.phone} · {review.email}</dd></div>
                <div><dt className="font-bold">Address</dt><dd className="mt-1 whitespace-pre-wrap text-chocolate">{review.address} — {review.pincode}</dd></div>
                {review.instructions ? <div><dt className="font-bold">Instructions</dt><dd className="mt-1 text-chocolate">{review.instructions}</dd></div> : null}
              </dl>
              <button type="button" onClick={() => setReview(null)} className="mt-8 inline-flex min-h-11 items-center gap-2 border border-ink px-5 py-3 text-xs font-bold tracking-[0.12em] hover:bg-butter">
                <ArrowLeft className="size-4" aria-hidden="true" /> EDIT DETAILS
              </button>
            </section>
            <OrderSummary subtotal={subtotal} deliveryFee={deliveryFee} lines={lines} />
          </div>
          <div className="mt-8 border border-ink bg-butter p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <LockKeyhole className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <div>
                <h2 className="font-bold">PAYMENT ISN’T CONNECTED YET</h2>
                <p className="mt-2 text-sm leading-relaxed text-chocolate">
                  Your details are validated and the order is ready for a payment provider. No payment or order has been submitted.
                </p>
                <button type="button" disabled className="mt-5 min-h-12 w-full cursor-not-allowed border border-ink bg-ink/60 px-6 py-3 text-xs font-bold tracking-[0.14em] text-cream/70">
                  PAYMENT NOT CONNECTED
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (lines.length === 0) {
    return (
      <main className="grid min-h-[70vh] place-items-center bg-cream px-4 py-20 text-center text-ink">
        <div>
          <ShoppingBag className="mx-auto size-12 text-burgundy" strokeWidth={1.25} aria-hidden="true" />
          <h1 className="mt-6 font-display text-6xl">YOUR BAG IS EMPTY.</h1>
          <p className="mt-4 text-sm text-chocolate">A cookie tin would look very good in there.</p>
          <Link to="/" hash="shop" className="mt-8 inline-flex min-h-12 items-center border border-ink bg-ink px-6 py-3 text-xs font-bold tracking-[0.14em] text-cream">
            SHOP THE GOOD STUFF
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-cream px-4 py-12 text-ink sm:px-6 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold tracking-[0.18em] text-burgundy">ALMOST COOKIE O’CLOCK</p>
        <h1 className="mt-4 font-display text-[clamp(4rem,8vw,7rem)] leading-[0.8] tracking-[-0.04em]">CHECKOUT</h1>
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_0.8fr]">
          <form onSubmit={handleSubmit} noValidate className="border border-ink bg-cream p-5 sm:p-8">
            <h2 className="font-display text-4xl">WHERE’S IT GOING?</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <FormField label="Customer name" name="name" error={errors.name}>
                <input id="name" name="name" autoComplete="name" className={inputClass} aria-invalid={Boolean(errors.name)} />
              </FormField>
              <FormField label="Phone number" name="phone" error={errors.phone}>
                <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} aria-invalid={Boolean(errors.phone)} />
              </FormField>
            </div>
            <div className="mt-5">
              <FormField label="Email" name="email" error={errors.email}>
                <input id="email" name="email" type="email" autoComplete="email" className={inputClass} aria-invalid={Boolean(errors.email)} />
              </FormField>
            </div>
            <div className="mt-5">
              <FormField label="Delivery address" name="address" error={errors.address}>
                <textarea id="address" name="address" autoComplete="street-address" rows={4} className={`${inputClass} resize-y`} aria-invalid={Boolean(errors.address)} />
              </FormField>
            </div>
            <div className="mt-5">
              <FormField label="Pincode" name="pincode" error={errors.pincode}>
                <input id="pincode" name="pincode" inputMode="numeric" autoComplete="postal-code" className={inputClass} aria-invalid={Boolean(errors.pincode)} />
              </FormField>
            </div>
            <div className="mt-5">
              <FormField label="Delivery instructions (optional)" name="instructions" error={errors.instructions}>
                <textarea id="instructions" name="instructions" rows={3} placeholder="Gate code, landmark, or a note for the courier" className={`${inputClass} resize-y`} />
              </FormField>
            </div>
            <button type="submit" className="mt-8 min-h-14 w-full border border-ink bg-burgundy px-6 py-4 text-xs font-bold tracking-[0.14em] text-cream transition-colors hover:bg-ink">
              REVIEW ORDER
            </button>
            <p className="mt-3 text-center text-xs text-chocolate">No payment is taken on this preview.</p>
          </form>
          <OrderSummary subtotal={subtotal} deliveryFee={deliveryFee} lines={lines} />
        </div>
      </div>
    </main>
  );
}

function FormField({ label, name, error, children }: { label: string; name: keyof CheckoutDetails; error: string | undefined; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs font-bold tracking-[0.1em]">{label}</label>
      {children}
      {error ? <p className="mt-2 text-xs font-semibold text-burgundy" role="alert">{error}</p> : null}
    </div>
  );
}

type OrderSummaryProps = {
  lines: ReturnType<typeof useCart>["lines"];
  subtotal: number;
  deliveryFee: number;
};

function OrderSummary({ lines, subtotal, deliveryFee }: OrderSummaryProps) {
  return (
    <aside className="border border-ink bg-butter p-5 sm:p-6" aria-label="Order summary">
      <h2 className="font-display text-4xl">YOUR GOOD STUFF</h2>
      <div className="mt-5 space-y-4">
        {lines.map((line) => (
          <div key={line.key} className="grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-3 border-b border-ink/25 pb-4">
            <img src={line.product.image} alt="" width={112} height={112} className="aspect-square size-full border border-ink object-cover" />
            <div className="min-w-0">
              <p className="font-display text-xl leading-none">{line.product.name}</p>
              <p className="mt-1 text-xs text-chocolate">{line.variant.label} × {line.quantity}</p>
            </div>
            <p className="text-sm font-bold">{formatPrice(line.variant.price * line.quantity)}</p>
          </div>
        ))}
      </div>
      <dl className="mt-5 space-y-2 text-sm">
        <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-bold">{formatPrice(subtotal)}</dd></div>
        <div className="flex justify-between"><dt>Delivery</dt><dd className="font-bold">{deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}</dd></div>
        <div className="flex justify-between border-t border-ink pt-3 text-lg font-bold"><dt>Total</dt><dd>{formatPrice(subtotal + deliveryFee)}</dd></div>
      </dl>
    </aside>
  );
}
