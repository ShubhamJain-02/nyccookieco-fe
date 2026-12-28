import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import heroVideo from "@/assets/hero-loop.mp4.asset.json";
import { heroPosterUrl } from "@/lib/products";

const reveal = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" as const } },
};

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (shouldReduceMotion) {
      video.pause();
    } else {
      video.play().catch(() => undefined);
    }
  }, [shouldReduceMotion]);

  return (
    <section className="relative isolate min-h-[720px] overflow-hidden border-b border-ink bg-burgundy text-cream sm:min-h-[780px]">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.045 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="absolute inset-0 -z-20"
      >
        <img
          src={heroPosterUrl}
          alt=""
          fetchPriority="high"
          width={1600}
          height={900}
          className="absolute inset-0 size-full object-cover object-[62%_center]"
        />
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-cover object-[62%_center]"
          poster={heroPosterUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={heroVideo.url} type="video/mp4" />
        </video>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-ink/15" aria-hidden="true" />

      <motion.div
        initial={shouldReduceMotion ? false : "hidden"}
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
        className="relative z-10 mx-auto flex min-h-[720px] max-w-[1600px] flex-col justify-between px-4 pb-24 pt-16 sm:min-h-[780px] sm:px-6 sm:pt-20 lg:px-10"
      >
        <motion.div variants={reveal} className="flex items-start justify-between gap-4">
          <p className="max-w-xs text-[0.65rem] font-bold leading-relaxed tracking-[0.2em] text-butter sm:text-xs">
            NEW YORK DESSERT ENERGY<br />FRESHLY BAKED, NEVER BORING.
          </p>
          <motion.div
            animate={{ rotate: shouldReduceMotion ? 0 : 360 }}
            transition={{ repeat: shouldReduceMotion ? 0 : Infinity, duration: 24, ease: "linear" }}
            className="hidden text-butter sm:block"
          >
            <Sparkles className="size-10" strokeWidth={1.4} aria-hidden="true" />
          </motion.div>
        </motion.div>

        <div className="max-w-6xl">
          <motion.h1
            variants={reveal}
            className="font-display text-[clamp(4.2rem,10.5vw,11rem)] leading-[0.76] tracking-[-0.055em] text-cream drop-shadow-[2px_2px_0_var(--color-ink)]"
          >
            WE TAKE OUR COOKIES VERY SERIOUSLY.
            <span className="mt-2 block italic text-butter">(NOT OURSELVES.)</span>
          </motion.h1>
          <motion.div variants={reveal} className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <p className="max-w-sm text-sm font-medium leading-relaxed text-cream sm:text-base">
              Big cookies. Brownies. Little moments of happiness.
            </p>
            <Link
              to="/"
              hash="shop"
              className="inline-flex min-h-13 items-center justify-center gap-3 border border-ink bg-butter px-6 py-4 text-xs font-bold tracking-[0.14em] text-ink shadow-[5px_5px_0_0_var(--color-ink)] transition-transform hover:-translate-y-1"
            >
              SHOP THE GOOD STUFF <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        <motion.div variants={reveal} className="flex items-end justify-between gap-4">
          <p className="max-w-[15rem] -rotate-3 font-handwritten text-3xl leading-none text-butter sm:text-4xl">
            warm. gooey. slightly unhinged.
          </p>
          <a href="#shop" className="grid size-12 shrink-0 place-items-center border border-cream text-cream transition-colors hover:bg-cream hover:text-ink" aria-label="Scroll to shop">
            <ArrowDownRight className="size-5" aria-hidden="true" />
          </a>
        </motion.div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 z-20 overflow-hidden border-t border-ink bg-butter py-3 text-ink">
        <p className="whitespace-nowrap text-center text-xs font-bold tracking-[0.2em]">
          COOKIES <span aria-hidden="true">★</span> BROWNIES <span aria-hidden="true">★</span> GIFT TINS <span aria-hidden="true">★</span> GOOD MOODS
        </p>
      </div>
    </section>
  );
}
