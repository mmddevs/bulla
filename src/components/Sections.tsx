import Image from "next/image";
import { ASSETS } from "@/lib/assets";
import { AddToCart, Counter, FlavorButton, Newsletter, Reveal } from "./motion";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-nav inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[0.7rem] font-bold tracking-[0.25em] text-white/70 uppercase">
      <span className="size-1.5 rounded-full bg-pink" />
      {children}
    </span>
  );
}

function Heading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`font-heading text-[clamp(3.2rem,7vw,7rem)] leading-[0.85] text-white ${className}`}>{children}</h2>;
}

/* ---------------- Marquee ---------------- */
const WORDS = ["Zéro sucre", "Zéro calorie", "Bulles ultra-fines", "Vrais extraits de fruits", "Recyclable à l’infini", "Bien frais"];

export function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="relative z-10 -rotate-2 overflow-hidden border-y border-white/10 bg-pink py-4 text-ink" aria-hidden>
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((w, i) => (
              <span key={`${k}-${i}`} className="font-display flex items-center gap-8 px-8 text-2xl font-black tracking-tight uppercase md:text-3xl">
                {w}
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" />
                  <path d="M12 8V16M8 12H16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Ingredients ---------------- */
const INGREDIENTS = [
  {
    name: "Eau de source pétillante",
    note: "Gazéifiée à 2 °C pour des bulles plus fines et plus durables.",
    icon: <path d="M12 3c3.5 4.5 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2.5-6.5 6-11Z" />,
  },
  {
    name: "Extrait de cerise sauvage",
    note: "Fruit pressé à froid. Aucun arôme artificiel.",
    icon: (
      <>
        <circle cx="8" cy="16" r="4" />
        <circle cx="16.5" cy="15" r="3.5" />
        <path d="M8 12c1-4 3-7 7-9M16.5 11.5C16 8 15.5 5 15 3" />
      </>
    ),
  },
  {
    name: "Feuille de stévia",
    note: "Une douceur végétale sans effet sur la glycémie.",
    icon: <path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15Zm0 0 7-7" />,
  },
  {
    name: "Zeste d’agrume",
    note: "Une touche d’huile de citron vert pour une fin de gorgée nette.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3 6.3 17.7" />
      </>
    ),
  },
];

export function Ingredients() {
  return (
    <section id="ingredients" className="relative px-[5%] py-32 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal className="flex flex-col gap-6 lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>Ingrédients</Eyebrow>
          <Heading>
            Quatre choses.
            <br />
            Rien d’autre.
          </Heading>
          <p className="max-w-md text-lg leading-relaxed text-white/70">
            Nous n’avons gardé dans la canette que ce qui donne vraiment du goût. Une étiquette courte, une saveur intense et pas un gramme de sucre.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
            {[
              { v: 0, s: " g", l: "Sucre" },
              { v: 0, s: "", l: "Calorie" },
              { v: 4, s: "", l: "Ingrédients" },
            ].map((x) => (
              <div key={x.l}>
                <div className="font-display text-4xl font-black text-white md:text-5xl">
                  <Counter to={x.v} suffix={x.s} />
                </div>
                <div className="mt-1 text-xs tracking-[0.2em] text-white/55 uppercase">{x.l}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {INGREDIENTS.map((ing, i) => (
            <Reveal key={ing.name} delay={i * 0.08} className={i % 2 === 1 ? "sm:translate-y-16" : ""}>
              <article className="glass-card group flex h-full flex-col gap-10 p-8 transition-colors duration-500 hover:border-pink/60 hover:bg-white/10">
                <div className="flex items-center justify-between">
                  <span className="grid size-14 place-items-center rounded-2xl bg-pink text-ink transition-transform duration-500 group-hover:-rotate-12">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      {ing.icon}
                    </svg>
                  </span>
                  <span className="font-display text-sm font-bold text-white/40">0{i + 1}</span>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">{ing.name}</h3>
                  <p className="mt-2 leading-relaxed text-white/65">{ing.note}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Taste ---------------- */
const FLAVORS = [
  {
    id: "cherry" as const,
    name: "Zéro Cerise",
    tag: "Cerise · Cola · Vanille",
    img: ASSETS.canCherry,
    copy: "La cerise noire d’abord, une vanille douce ensuite, puis le piquant du cola.",
    notes: [
      { l: "Douceur", v: 62 },
      { l: "Pétillant", v: 88 },
      { l: "Fruité", v: 74 },
    ],
  },
  {
    id: "lime" as const,
    name: "Zéro Citron vert",
    tag: "Citron vert · Myrtille · Menthe",
    img: ASSETS.canLime,
    copy: "Un zeste de citron vert bien vif, de la myrtille sauvage et un souffle de menthe fraîche.",
    notes: [
      { l: "Douceur", v: 44 },
      { l: "Pétillant", v: 94 },
      { l: "Fruité", v: 86 },
    ],
  },
];

export function Taste() {
  return (
    <section id="taste" className="relative px-[5%] py-32 md:py-40">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-20 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="flex flex-col gap-6">
            <Eyebrow>Saveurs</Eyebrow>
            <Heading>
              À vous de
              <br />
              choisir.
            </Heading>
          </div>
          <p className="max-w-sm text-lg leading-relaxed text-white/70">
            Deux saveurs, une règle : chaque canette doit être meilleure que la version sucrée. Choisissez-en une et toute la page change.
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {FLAVORS.map((f, i) => (
            <Reveal key={f.id} delay={i * 0.12}>
              <article className="glass-card group relative grid h-full overflow-hidden p-8 xl:grid-cols-[auto_1fr] xl:gap-8 md:p-10">
                <div className="relative mx-auto -mb-4 h-72 w-44 xl:mb-0 xl:h-full xl:min-h-80">
                  <div className="absolute inset-x-0 bottom-6 mx-auto h-8 w-32 rounded-[50%] bg-black/50 blur-xl" />
                  <Image
                    src={f.img}
                    alt={`Canette ${f.name}`}
                    fill
                    sizes="(max-width: 640px) 176px, 220px"
                    className="object-contain transition-transform duration-700 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-translate-y-4 group-hover:-rotate-6"
                  />
                </div>
                <div className="flex flex-col gap-6">
                  <div>
                    <span className="text-xs tracking-[0.2em] text-pink uppercase">{f.tag}</span>
                    <h3 className="font-heading mt-2 text-6xl leading-none text-white">{f.name}</h3>
                  </div>
                  <p className="leading-relaxed text-white/70">{f.copy}</p>
                  <dl className="flex flex-col gap-4">
                    {f.notes.map((n) => (
                      <div key={n.l}>
                        <div className="mb-1.5 flex justify-between text-xs tracking-wider text-white/60 uppercase">
                          <dt>{n.l}</dt>
                          <dd>{n.v} %</dd>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                          <div className="h-full rounded-full bg-pink" style={{ width: `${n.v}%` }} />
                        </div>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-2">
                    <span className="font-display text-3xl font-black text-white">2,99 €</span>
                    <FlavorButton flavor={f.id}>Choisir</FlavorButton>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Eco ---------------- */
export function Eco() {
  return (
    <section id="eco" className="relative overflow-hidden px-[5%] py-32 md:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative order-2 lg:order-1">
          <div className="glass-card relative grid aspect-square max-w-xl place-items-center overflow-hidden">
            <div className="absolute inset-[12%] rounded-full border border-dashed border-white/20 motion-safe:animate-[spin_40s_linear_infinite]" />
            <div className="absolute inset-[24%] rounded-full border border-white/10" />
            <div className="text-center">
              <div className="font-heading text-[clamp(7rem,16vw,13rem)] leading-none text-pink">∞</div>
              <p className="font-nav -mt-4 text-xs font-bold tracking-[0.3em] text-white/70 uppercase">Recyclable sans fin</p>
            </div>
          </div>
        </Reveal>

        <div className="order-1 flex flex-col gap-8 lg:order-2">
          <Reveal className="flex flex-col gap-6">
            <Eyebrow>Écologie</Eyebrow>
            <Heading>
              Canette légère.
              <br />
              Empreinte réduite.
            </Heading>
            <p className="max-w-lg text-lg leading-relaxed text-white/70">
              L’aluminium redevient une canette en 60 jours environ, indéfiniment. La nôtre est en métal recyclé, livrée en carton sans plastique et produite à l’énergie solaire.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { v: 73, s: " %", l: "Aluminium recyclé" },
              { v: 100, s: " %", l: "Emballages sans plastique" },
              { v: 60, s: " j", l: "De canette à canette" },
            ].map((x, i) => (
              <Reveal key={x.l} delay={0.1 + i * 0.08}>
                <div className="glass-card h-full p-6">
                  <div className="font-display text-4xl font-black text-white">
                    <Counter to={x.v} suffix={x.s} />
                  </div>
                  <p className="mt-2 text-sm text-white/60">{x.l}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Reviews ---------------- */
const REVIEWS = [
  { q: "Enfin un soda light qui n’a pas un goût de compromis. Celui à la cerise ne quitte plus mon frigo.", n: "Amara K.", r: "Course à pied, Lisbonne" },
  { q: "Les bulles sont incroyablement fines. Un Zéro Citron vert après le sport, c’est un bonheur.", n: "Theo M.", r: "Escalade, Berlin" },
  { q: "Il y a trois mois, j’ai remplacé mon cola de l’après-midi par Bulla. Aucun regret.", n: "Inès D.", r: "Design, Dakar" },
];

function Stars() {
  return (
    <div className="flex gap-1 text-pink" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
        </svg>
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="relative px-[5%] py-32 md:py-40">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16 flex flex-col items-center gap-6 text-center">
          <Eyebrow>Avis</Eyebrow>
          <Heading>Goûtez. Souriez. Recommencez.</Heading>
          <div className="flex items-center gap-3 text-white/70">
            <Stars />
            <span className="text-sm">
              Note moyenne de <strong className="text-white">4,9</strong> sur plus de 12 000 fans
            </span>
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.n} delay={i * 0.1}>
              <figure className="glass-card flex h-full flex-col gap-8 p-8 transition-transform duration-500 hover:-translate-y-2">
                <Stars />
                <blockquote className="font-display flex-1 text-xl leading-snug text-white">« {r.q} »</blockquote>
                <figcaption className="flex items-center gap-3 border-t border-white/10 pt-6">
                  <span className="font-heading grid size-11 place-items-center rounded-full bg-pink text-xl text-ink">{r.n[0]}</span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold text-white">{r.n}</span>
                    <span className="text-xs text-white/55">{r.r}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Shop ---------------- */
const PACKS = [
  { n: "À l’unité", d: "Une canette bien fraîche", p: "2,99", c: 1 },
  { n: "Pack de 6", d: "Les deux saveurs au choix", p: "15,99", c: 6, hot: true },
  { n: "Caisse", d: "12 canettes, livraison offerte", p: "28,99", c: 12 },
];

export function Shop() {
  return (
    <section id="shop" className="relative px-[5%] py-32 md:py-40">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-16 flex flex-col gap-6">
          <Eyebrow>Boutique</Eyebrow>
          <Heading>
            Remplissez
            <br />
            le frigo.
          </Heading>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {PACKS.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1}>
              <article
                className={`glass-card relative flex h-full flex-col gap-8 p-8 ${p.hot ? "border-pink! bg-white/10!" : ""}`}
              >
                {p.hot && (
                  <span className="absolute -top-3 right-8 rounded-full bg-pink px-3 py-1 text-[0.65rem] font-bold tracking-widest text-ink uppercase">
                    Meilleur prix
                  </span>
                )}
                <div className="flex items-end gap-1" aria-hidden>
                  {Array.from({ length: Math.min(p.c, 6) }).map((_, k) => (
                    <span
                      key={k}
                      className="block h-12 w-6 rounded-md border border-white/20 bg-linear-to-b from-white/30 to-white/5"
                      style={{ transform: `translateY(${(k % 2) * -6}px)` }}
                    />
                  ))}
                  {p.c > 6 && <span className="ml-2 text-sm text-white/60">×2</span>}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">{p.n}</h3>
                  <p className="mt-1 text-white/60">{p.d}</p>
                </div>
                <div className="font-display mt-auto text-5xl font-black text-white">
                  {p.p}
                  <span className="ml-1 align-top text-2xl">€</span>
                </div>
                <AddToCart />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact / Footer ---------------- */
export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden px-[5%] pt-32 pb-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="glass-card flex flex-col items-start justify-between gap-10 p-10 md:flex-row md:items-center md:p-16">
          <div className="flex flex-col gap-4">
            <Eyebrow>Contact</Eyebrow>
            <h2 className="font-heading text-[clamp(2.8rem,5vw,4.5rem)] leading-[0.9] text-white">Goûtez en premier.</h2>
            <p className="max-w-sm text-white/65">Nouvelles saveurs, séries limitées et parfois une caisse offerte. Pas de spam, juste des bulles.</p>
          </div>
          <Newsletter />
        </Reveal>

        <div className="mt-24 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-2 md:grid-cols-4">
          <div className="flex flex-col gap-3">
            <span className="font-heading text-3xl text-white">Bulla</span>
            <p className="text-sm text-white/55">La fraîcheur pur zéro, préparée avec soin depuis 2021.</p>
          </div>
          {[
            { t: "Découvrir", l: [["Ingrédients", "#ingredients"], ["Saveurs", "#taste"], ["Écologie", "#eco"], ["Avis", "#reviews"]] },
            { t: "Boutique", l: [["Canette à l’unité", "#shop"], ["Pack de 6", "#shop"], ["Caisse", "#shop"]] },
            { t: "Nous écrire", l: [["hello@bulla.drinks", "mailto:hello@bulla.drinks"], ["Instagram", "#"], ["TikTok", "#"]] },
          ].map((c) => (
            <div key={c.t} className="flex flex-col gap-3">
              <span className="font-nav text-xs font-bold tracking-[0.25em] text-white/45 uppercase">{c.t}</span>
              {c.l.map(([label, href]) => (
                <a key={label} href={href} className="w-fit text-sm text-white/75 transition-colors hover:text-pink">
                  {label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div
          className="font-heading pointer-events-none mt-16 text-center text-[clamp(6rem,26vw,22rem)] leading-[0.75] text-white/6 select-none"
          aria-hidden
        >
          Bulla
        </div>
        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-white/45 sm:flex-row">
          <span>© 2026 Bulla Drinks Co. Marque fictive.</span>
          <span>À boire frais. Canette à recycler.</span>
        </div>
      </div>
    </footer>
  );
}
