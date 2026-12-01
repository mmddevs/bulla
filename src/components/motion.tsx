"use client";

import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FLAVOR_EVENT, type Flavor } from "@/lib/assets";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: EASE, onUpdate: setVal });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/** Lets any section drive the hero flavor switch. */
export function FlavorButton({ flavor, children }: { flavor: Flavor; children: ReactNode }) {
  const [active, setActive] = useState<Flavor>("cherry");
  useEffect(() => {
    const on = (e: Event) => setActive((e as CustomEvent<Flavor>).detail);
    window.addEventListener(`${FLAVOR_EVENT}:changed`, on);
    return () => window.removeEventListener(`${FLAVOR_EVENT}:changed`, on);
  }, []);
  const isActive = active === flavor;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(FLAVOR_EVENT, { detail: flavor }))}
      className={`group inline-flex items-center gap-3 rounded-full py-2 pr-2 pl-5 text-sm font-semibold transition active:scale-[0.97] ${
        isActive ? "bg-pink text-ink" : "bg-black/45 text-white hover:bg-black/65"
      }`}
    >
      {isActive ? "Servi" : children}
      <span
        className={`grid size-8 place-items-center rounded-full text-base transition-transform duration-500 group-hover:rotate-90 ${
          isActive ? "bg-ink text-pink" : "bg-pink text-ink"
        }`}
        aria-hidden
      >
        {isActive ? "✓" : "+"}
      </span>
    </button>
  );
}

export function AddToCart({ label = "Ajouter au panier" }: { label?: string }) {
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2200);
    return () => clearTimeout(t);
  }, [added]);
  return (
    <button
      type="button"
      onClick={() => setAdded(true)}
      aria-live="polite"
      className={`relative w-full overflow-hidden rounded-full py-3.5 text-sm font-bold transition active:scale-[0.98] ${
        added ? "bg-pink text-ink" : "bg-white text-ink hover:bg-pink"
      }`}
    >
      <motion.span key={String(added)} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="block">
        {added ? "Ajouté au panier ✓" : label}
      </motion.span>
    </button>
  );
}

export function Newsletter() {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  return (
    <div className="w-full max-w-md">
    <form
      className="flex w-full flex-col gap-3 sm:flex-row"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const email = new FormData(e.currentTarget).get("email")?.toString() ?? "";
        setState(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "done" : "error");
      }}
    >
      <label htmlFor="email" className="sr-only">
        Adresse e-mail
      </label>
      <input
        id="email"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="vous@exemple.fr"
        aria-invalid={state === "error"}
        className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-base text-white placeholder:text-white/40 focus:border-pink focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-full bg-pink px-6 py-3.5 text-sm font-bold text-ink transition hover:brightness-105 active:scale-[0.97]"
      >
        {state === "done" ? "Inscription faite ✓" : "Je m’abonne"}
      </button>
    </form>
      <p className="mt-3 min-h-5 text-xs text-white/60" aria-live="polite">
        {state === "error" ? "Cette adresse semble incorrecte. Vérifiez-la." : state === "done" ? "La première nouveauté arrive bientôt dans votre boîte." : ""}
      </p>
    </div>
  );
}
