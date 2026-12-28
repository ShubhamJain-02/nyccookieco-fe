import { useState, type FormEvent } from "react";
import { ArrowUpRight, Instagram, MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Footer() {
  const [newsletterMessage, setNewsletterMessage] = useState("");

  function handleNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    if (!email) return;
    setNewsletterMessage("Newsletter signup isn’t connected yet. Follow us on Instagram for the latest drops.");
  }

  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1.2fr]">
          <div>
            <Link to="/" className="font-display text-5xl leading-[0.82] tracking-tight">
              NYC COOKIE
              <span className="mt-2 block font-sans text-xs font-bold tracking-[0.3em] text-butter">COMPANY</span>
            </Link>
            <p className="mt-6 max-w-xs font-handwritten text-3xl text-butter">big cookies. little moments of happiness.</p>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-[0.18em] text-butter">THE SHORTCUTS</h2>
            <nav className="mt-5 flex flex-col gap-3 text-sm" aria-label="Footer navigation">
              <Link to="/" hash="shop" className="hover:text-butter">Shop everything</Link>
              <Link to="/" hash="our-story" className="hover:text-butter">Our story</Link>
              <a href="https://www.instagram.com/nyccookiecompany/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-butter">
                Instagram <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-[0.18em] text-butter">SAY HELLO</h2>
            <div className="mt-5 space-y-4 text-sm text-cream/80">
              <p>New York energy.<br />Baked for big feelings.</p>
              <a href="https://www.instagram.com/nyccookiecompany/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-butter">
                <Instagram className="size-4" aria-hidden="true" /> @nyccookiecompany
              </a>
              <p className="flex items-center gap-2 text-cream/50">
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp · number coming soon
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-[0.18em] text-butter">THE COOKIE CLUB</h2>
            <p className="mt-5 text-sm leading-relaxed text-cream/80">New drops, secret flavours and very good excuses to order dessert.</p>
            <form onSubmit={handleNewsletter} className="mt-5 flex border border-cream/40">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                required
                name="email"
                defaultValue=""
                placeholder="YOUR EMAIL"
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-xs tracking-[0.08em] text-cream placeholder:text-cream/50 focus:outline-2 focus:outline-butter"
              />
              <button type="submit" className="shrink-0 bg-butter px-4 text-xs font-bold tracking-[0.12em] text-ink transition-colors hover:bg-cream">
                JOIN
              </button>
            </form>
            {newsletterMessage ? <p className="mt-3 text-xs leading-relaxed text-butter" role="status">{newsletterMessage}</p> : null}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/25 pt-6 text-[0.65rem] font-semibold tracking-[0.12em] text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NYC COOKIE COMPANY</p>
          <p>MADE WITH BUTTER. POWERED BY BIG FEELINGS.</p>
        </div>
      </div>
      <div className="overflow-hidden border-t border-cream/20 py-3" aria-hidden="true">
        <p className="whitespace-nowrap text-center font-display text-[clamp(3.5rem,11vw,11rem)] leading-none tracking-[-0.05em] text-burgundy">
          COOKIE MONSTER ENERGY
        </p>
      </div>
    </footer>
  );
}
