import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, ShoppingBag } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/components/storefront/cart-context";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

function CookieMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="8" fill="currentColor" />
      <circle cx="32" cy="32" r="22" className="fill-cream" />
      <circle cx="24" cy="22" r="4" className="fill-chocolate" />
      <circle cx="39" cy="25" r="5" className="fill-chocolate" />
      <circle cx="28" cy="37" r="5" className="fill-chocolate" />
      <circle cx="42" cy="41" r="3.5" className="fill-chocolate" />
      <circle cx="19" cy="34" r="2.5" className="fill-chocolate" />
    </svg>
  );
}

export function Header() {
  const { itemCount, setCartOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="border-b border-ink bg-burgundy px-4 py-2 text-center text-[0.65rem] font-bold tracking-[0.18em] text-cream sm:text-xs">
        FRESHLY BAKED. SERIOUSLY GOOD. <span aria-hidden="true">★</span> SMALL BATCH, BIG ENERGY.
      </div>
      <header className="sticky top-0 z-40 border-b border-ink bg-cream text-ink">
        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
          <Link to="/" className="flex min-w-0 items-center gap-2.5" aria-label="NYC Cookie Company home">
            <CookieMark className="size-9 shrink-0 text-burgundy sm:size-10" />
            <span className="font-display text-xl leading-[0.8] tracking-tight sm:text-2xl">
              NYC COOKIE
              <span className="block font-sans text-[0.52rem] font-bold tracking-[0.26em] sm:text-[0.6rem]">
                COMPANY
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-xs font-bold tracking-[0.14em] md:flex" aria-label="Main navigation">
            <Link to="/" hash="shop" className="transition-colors hover:text-burgundy">
              SHOP
            </Link>
            <Link to="/" hash="our-story" className="transition-colors hover:text-burgundy">
              OUR STORY
            </Link>
            <a
              href="https://www.instagram.com/nyccookiecompany/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-burgundy"
            >
              INSTAGRAM <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="grid size-11 place-items-center border border-ink md:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="size-5" aria-hidden="true" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[88%] max-w-sm border-r border-ink bg-burgundy p-0 text-cream">
                <SheetHeader className="border-b border-cream/30 p-6 text-left">
                  <SheetTitle className="font-display text-4xl text-cream">THE GOOD STUFF</SheetTitle>
                  <SheetDescription className="text-cream/70">Cookies, brownies and little moments of happiness.</SheetDescription>
                </SheetHeader>
                <nav className="flex flex-col p-6" aria-label="Mobile navigation">
                  <SheetClose asChild>
                    <Link to="/" hash="shop" className="border-b border-cream/30 py-5 font-display text-4xl">
                      Shop
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link to="/" hash="our-story" className="border-b border-cream/30 py-5 font-display text-4xl">
                      Our story
                    </Link>
                  </SheetClose>
                  <a
                    href="https://www.instagram.com/nyccookiecompany/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between border-b border-cream/30 py-5 font-display text-4xl"
                  >
                    Instagram <ArrowUpRight className="size-6" aria-hidden="true" />
                  </a>
                </nav>
                <p className="px-6 font-handwritten text-3xl text-butter">made for your cookie era.</p>
              </SheetContent>
            </Sheet>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative grid size-11 place-items-center border border-ink bg-butter transition-colors hover:bg-burgundy hover:text-cream"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="size-5" aria-hidden="true" />
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full border border-ink bg-burgundy px-1 text-[0.62rem] font-bold text-cream"
                  aria-label={`${itemCount} items in bag`}
                >
                  {itemCount}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
