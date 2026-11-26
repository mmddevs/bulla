"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#top", label: "Accueil" },
  { href: "#ingredients", label: "Ingrédients" },
  { href: "#taste", label: "Saveurs" },
  { href: "#eco", label: "Écologie" },
  { href: "#reviews", label: "Avis" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className={`header intro-header${scrolled ? " scrolled" : ""}`}>
      <a href="#top" className="logo" aria-label="Bulla, accueil">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
          <path d="M12 8V16M8 12H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span>Bulla</span>
      </a>
      <nav className="nav glass" aria-label="Navigation principale">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className={`nav-item${active === l.href ? " active" : ""}`}>
            {l.label}
          </a>
        ))}
      </nav>
      <a href="#contact" className="contact-btn">
        Contact
      </a>
    </header>
  );
}
