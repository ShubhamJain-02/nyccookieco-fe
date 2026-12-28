import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Plus, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/components/storefront/cart-context";
import { bestsellers, formatPrice, getProduct, products, type Product } from "@/lib/products";

export function BrandStatement() {
  const product = getProduct("classic-chocolate-chunk-cookie");
  if (!product) return null;

  return (
    <section id="our-story" className="relative overflow-hidden border-b border-ink bg-burgundy text-cream">
      <div className="mx-auto grid max-w-[1600px] lg:min-h-[720px] lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative z-10 flex flex-col justify-center px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-6 text-xs font-bold tracking-[0.2em] text-butter"
          >
            OUR STORY · BAKED IN BIG FEELINGS
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65 }}
            className="max-w-4xl font-display text-[clamp(4.2rem,10vw,10rem)] leading-[0.76] tracking-[-0.055em]"
          >
            NOT JUST A COOKIE.
            <span className="block italic text-butter">A WHOLE MOOD.</span>
          </motion.h2>
          <div className="mt-10 flex items-center gap-4">
            <Sparkles className="size-8 text-butter" aria-hidden="true" />
            <p className="max-w-md text-sm leading-relaxed text-cream/80 sm:text-base">
              We make the kind of dessert that interrupts your group chat. Thick cookies, fudgy brownies and tins worth keeping — all with a little New York attitude.
            </p>
          </div>
          <p className="mt-8 -rotate-3 self-start font-handwritten text-4xl text-butter sm:text-5xl">zero regrets. extra crumbs.</p>
        </div>
        <div className="relative min-h-[360px] border-t border-ink lg:min-h-0 lg:border-l lg:border-t-0">
          <img
            src={product.image}
            alt="Close-up of thick chocolate chunk cookies"
            width={1200}
            height={900}
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute bottom-6 left-6 border border-ink bg-butter px-5 py-4 text-ink shadow-[6px_6px_0_0_var(--color-ink)]">
            <p className="text-xs font-bold tracking-[0.15em]">THE NYC COOKIE MOOD</p>
            <p className="font-handwritten text-3xl">gooey &gt; everything</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Bestsellers() {
  return (
    <section className="border-b border-ink bg-butter text-ink">
      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[0.75fr_1.25fr]">
        <div className="border-b border-ink px-4 py-14 sm:px-6 lg:border-b-0 lg:border-r lg:px-10 lg:py-20">
          <p className="text-xs font-bold tracking-[0.18em]">THE PEOPLE HAVE SPOKEN</p>
          <h2 className="mt-4 font-display text-[clamp(4rem,8vw,8rem)] leading-[0.78] tracking-[-0.05em]">
            THE HALL OF FAME.
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed sm:text-base">
            Five ways to become the favourite person in the room. No speeches required.
          </p>
        </div>
        <div>
          {bestsellers.map((product, index) => (
            <BestsellerRow key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BestsellerRow({ product, index }: { product: Product; index: number }) {
  const { addLine } = useCart();
  const variant = product.variants[0];
  if (!variant) return null;

  return (
    <motion.article
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delay: index * 0.05 }}
      className="group grid grid-cols-[auto_72px_minmax(0,1fr)_auto] items-center gap-3 border-b border-ink p-4 last:border-b-0 sm:grid-cols-[auto_104px_minmax(0,1fr)_auto_auto] sm:gap-5 sm:p-5"
    >
      <span className="font-display text-2xl italic text-burgundy">{String(index + 1).padStart(2, "0")}</span>
      <Link to="/products/$productId" params={{ productId: product.id }} className="block overflow-hidden border border-ink">
        <img
          src={product.image}
          alt={product.imageAlt}
          width={208}
          height={208}
          loading="lazy"
          className="aspect-square size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="min-w-0">
        <Link to="/products/$productId" params={{ productId: product.id }} className="font-display text-2xl leading-none hover:text-burgundy sm:text-3xl">
          {product.name}
        </Link>
        <p className="mt-1 text-xs text-chocolate">{variant.label} · {formatPrice(variant.price)}</p>
      </div>
      <button
        type="button"
        onClick={() => addLine(product.id, variant.id)}
        className="grid size-11 place-items-center border border-ink bg-cream transition-colors hover:bg-burgundy hover:text-cream"
        aria-label={`Add ${product.name} to bag`}
      >
        <Plus className="size-5" aria-hidden="true" />
      </button>
      <Link to="/products/$productId" params={{ productId: product.id }} className="hidden size-11 place-items-center border border-ink transition-colors hover:bg-cream sm:grid" aria-label={`View ${product.name}`}>
        <ArrowRight className="size-5" aria-hidden="true" />
      </Link>
    </motion.article>
  );
}

export function InstagramGallery() {
  const galleryProducts = [products[0], products[8], products[4], products[1]].filter(
    (product): product is Product => product !== undefined,
  );

  return (
    <section className="border-b border-ink bg-cream px-4 py-16 text-ink sm:px-6 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-burgundy">@NYCCOOKIECOMPANY</p>
            <h2 className="mt-4 max-w-4xl font-display text-[clamp(3.5rem,8vw,8rem)] leading-[0.78] tracking-[-0.05em]">
              GOOD COOKIES.<br />GREAT COMPANY.
            </h2>
          </div>
          <a
            href="https://www.instagram.com/nyccookiecompany/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 border border-ink bg-ink px-5 py-3 text-xs font-bold tracking-[0.12em] text-cream transition-colors hover:bg-burgundy"
          >
            FOLLOW OUR COOKIE JOURNEY <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {galleryProducts.map((product, index) => (
            <motion.a
              key={product.id}
              href="https://www.instagram.com/nyccookiecompany/"
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.06 }}
              className={`group relative overflow-hidden border border-ink ${index % 2 === 0 ? "translate-y-0 lg:translate-y-8" : ""}`}
              aria-label={`See ${product.name} on Instagram`}
            >
              <img
                src={product.image}
                alt={product.imageAlt}
                width={600}
                height={600}
                loading="lazy"
                className="aspect-square size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 grid place-items-center bg-burgundy/0 text-cream opacity-0 transition-all group-hover:bg-burgundy/70 group-hover:opacity-100">
                <ArrowUpRight className="size-8" aria-hidden="true" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
