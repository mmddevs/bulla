"use client";

import { useEffect, useRef, useState } from "react";

function Loader() {
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onP = (e: Event) => setProgress((e as CustomEvent<number>).detail);
    const onL = () => setLoaded(true);
    window.addEventListener("bulla:progress", onP);
    window.addEventListener("bulla:loaded", onL);
    return () => {
      window.removeEventListener("bulla:progress", onP);
      window.removeEventListener("bulla:loaded", onL);
    };
  }, []);
  return (
    <div
      className="loader"
      aria-hidden={loaded}
      style={{ opacity: loaded ? 0 : 1, visibility: loaded ? "hidden" : "visible", transition: "opacity .8s ease, visibility .8s" }}
    >
      <div className="flex flex-col items-center gap-6">
        <span className="font-heading text-7xl text-white">Bulla</span>
        <div className="h-px w-48 overflow-hidden rounded bg-white/15">
          <div className="h-full bg-pink transition-[width] duration-300" style={{ width: `${Math.max(progress, 6)}%` }} />
        </div>
        <span className="font-nav text-[0.65rem] tracking-[0.3em] text-white/60">ON SERT · {progress} %</span>
      </div>
    </div>
  );
}
import gsap from "gsap";
import { ASSETS, FLAVOR_EVENT, type Flavor } from "@/lib/assets";

type Texture = unknown;
type Material = {
  pbrMetallicRoughness: { baseColorTexture: { setTexture: (t: Texture) => void } | null };
};
type ModelViewerEl = HTMLElement & {
  cameraOrbit: string;
  model?: { materials: Material[] };
  createTexture: (uri: string) => Promise<Texture>;
};
type BerryEl = HTMLElement & { src: string };

// Blueberries fill their frame more than cherries: rest at a smaller size so the can stays readable.
const BLUEBERRY_SCALE = 0.66;

const BERRIES_FG = [
  { cls: "b1", orbit: "45deg 120deg 105%" },
  { cls: "b2", orbit: "-120deg 45deg 105%" },
  { cls: "b3", orbit: "200deg 90deg 105%" },
  { cls: "b4", orbit: "10deg 20deg 105%" },
  { cls: "b5", orbit: "-45deg 160deg 105%" },
  { cls: "b6", orbit: "80deg 75deg 105%" },
];
const BERRIES_BG = [
  { cls: "b7", orbit: "-20deg 110deg 105%" },
  { cls: "b8", orbit: "160deg 45deg 105%" },
  { cls: "b9", orbit: "45deg 20deg 105%" },
];
const LEAVES = [
  { cls: "l1", orbit: "45deg 75deg 105%" },
  { cls: "l2", orbit: "-30deg 60deg 105%" },
  { cls: "l3", orbit: "120deg 85deg 105%" },
  { cls: "l4", orbit: "10deg 45deg 105%" },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const scope = root.current;
    if (!scope) return;
    const $ = <T extends Element>(s: string) => scope.querySelector(s) as T;
    const modelViewer = $<ModelViewerEl>("#product-model");
    const berriesFG = $<HTMLElement>(".berries-container");
    const berriesBG = $<HTMLElement>(".berries-container-bg");
    const leavesBG = $<HTMLElement>(".leaves-container");
    const heroCenter = $<HTMLElement>(".hero-center");
    const allBerries = Array.from(scope.querySelectorAll<BerryEl>(".berry"));
    const leaves = Array.from(scope.querySelectorAll<HTMLElement>(".leaf"));
    const cards = Array.from(scope.querySelectorAll<HTMLButtonElement>(".card"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let isSwitching = false;
    let switchSpin = 0;
    let current: Flavor = "cherry";
    let limeTexture: Texture | null = null;
    let cherryTexture: Texture | null = null;
    let disposed = false;
    const timeouts = new Set<number>();

    /* ---------- Loader + intro ---------- */
    const intro = gsap.timeline({ paused: true });
    gsap.set(".intro-header", { y: -40, opacity: 0 });
    gsap.set(scope.querySelectorAll(".line-mask > span"), { yPercent: 110 });
    gsap.set(scope.querySelectorAll(".intro-fade"), { y: 24, opacity: 0 });
    gsap.set(scope.querySelectorAll(".card"), { x: 40, opacity: 0 });
    intro
      .to(".intro-header", { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, 0)
      .to(scope.querySelectorAll(".line-mask > span"), { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.08 }, 0.1)
      .to(scope.querySelectorAll(".intro-fade"), { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.08 }, 0.45)
      .to(scope.querySelectorAll(".card"), { x: 0, opacity: 1, duration: 0.9, ease: "back.out(1.4)", stagger: 0.1 }, 0.5);

    let revealed = false;
    const reveal = () => {
      if (revealed || disposed) return;
      revealed = true;
      window.dispatchEvent(new Event("bulla:loaded"));
      intro.play();
    };
    const fallback = window.setTimeout(reveal, 4000);
    const onProgress = (e: Event) => {
      const p = (e as CustomEvent<{ totalProgress: number }>).detail?.totalProgress ?? 0;
      window.dispatchEvent(new CustomEvent("bulla:progress", { detail: Math.round(p * 100) }));
    };
    modelViewer.addEventListener("progress", onProgress);

    /* ---------- Texture preload ---------- */
    // The model already ships with the Cherry label: never apply a texture on load, it would flash on screen.
    const onLoad = async () => {
      reveal();
      try {
        limeTexture = await modelViewer.createTexture(ASSETS.texLime);
        cherryTexture = await modelViewer.createTexture(ASSETS.texCherry);
      } catch (e) {
        console.error("Texture preload failed", e);
      }
    };
    modelViewer.addEventListener("load", onLoad);
    import("@google/model-viewer");

    /* ---------- Flavor switch ---------- */
    const applyTexture = (tex: Texture | null) => {
      if (!modelViewer.model || !tex) return;
      modelViewer.model.materials.forEach((m) => m.pbrMetallicRoughness.baseColorTexture?.setTexture(tex));
    };

    const switchFlavor = (flavor: Flavor) => {
      if (isSwitching || flavor === current) return;
      isSwitching = true;
      current = flavor;
      const body = document.body;
      cards.forEach((c) => {
        const on = c.dataset.flavor === flavor;
        c.classList.toggle("active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      window.dispatchEvent(new CustomEvent(`${FLAVOR_EVENT}:changed`, { detail: flavor }));

      // 1. Background
      const target =
        flavor === "lime"
          ? { inner: "#0b4f8a", mid: "#04294e", outer: "#010c14" }
          : { inner: "#9c1740", mid: "#520a22", outer: "#17030a" };
      gsap.to(document.body, {
        "--bg-inner": target.inner,
        "--bg-mid": target.mid,
        "--bg-outer": target.outer,
        duration: 1.5,
        ease: "power2.inOut",
      });

      // 2. Can spin + motion blur, texture swap at the peak
      const spin = { val: 0, blur: 0 };
      gsap.to(spin, {
        val: 360,
        blur: 15,
        duration: 0.6,
        ease: "power2.in",
        onUpdate: () => {
          switchSpin = spin.val;
          modelViewer.style.filter = `blur(${spin.blur}px)`;
        },
        onComplete: () => {
          body.classList.toggle("lime-theme", flavor === "lime");
          applyTexture(flavor === "lime" ? limeTexture : cherryTexture);
          gsap.to(spin, {
            val: 720,
            blur: 0,
            duration: 1.5,
            ease: "back.out(0.7)",
            onUpdate: () => {
              switchSpin = spin.val;
              modelViewer.style.filter = `blur(${spin.blur}px)`;
            },
            onComplete: () => {
              switchSpin = 0;
              modelViewer.style.filter = "none";
            },
          });
        },
      });

      // 3. Berries implode → swap model → explode to new positions
      let done = 0;
      allBerries.forEach((berry) => {
        const bW = berry.offsetWidth / 2;
        const bH = berry.offsetHeight / 2;
        const rect = scope.getBoundingClientRect();
        const centerX = window.innerWidth / 2 - rect.left - berry.offsetLeft - bW;
        const centerY = Math.min(window.innerHeight, rect.height) / 2 - berry.offsetTop - bH;
        const startAngle = parseFloat(berry.dataset.angle ?? "0") || 0;
        const baseX = parseFloat(berry.dataset.baseX ?? "0") || 0;
        const baseY = parseFloat(berry.dataset.baseY ?? "0") || 0;
        const restScale = flavor === "lime" ? BLUEBERRY_SCALE : 1;
        const nextX = (Math.random() - 0.5) * 200;
        const nextY = (Math.random() - 0.5) * 200;

        gsap.set(berry, { rotation: startAngle, x: baseX, y: baseY });
        const timeline = gsap.timeline();
        timeline
          .to(berry, {
            x: centerX,
            y: centerY,
            rotation: startAngle + 45,
            scale: 0.1,
            opacity: 0,
            duration: 0.5,
            ease: "power2.in",
            onComplete: () => {
              heroCenter.style.zIndex = "50";
              // Hold this berry hidden until its new model is really there
              if (berry.offsetParent) {
                timeline.pause();
                let timer = 0;
                const resume = () => {
                  clearTimeout(timer);
                  timeouts.delete(timer);
                  berry.removeEventListener("load", resume);
                  if (!disposed) timeline.resume();
                };
                berry.addEventListener("load", resume);
                timer = window.setTimeout(resume, 3000);
                timeouts.add(timer);
              }
              berry.src = flavor === "lime" ? ASSETS.blueberry : ASSETS.cherry;
            },
          })
          .to(berry, { duration: 0.3 })
          .to(berry, {
            onStart: () => {
              heroCenter.style.zIndex = "1";
            },
            x: nextX,
            y: nextY,
            rotation: startAngle + 90,
            scale: restScale,
            opacity: berry.dataset.op ?? 1,
            duration: 0.9,
            ease: "back.out(1.5)",
            onComplete: () => {
              berry.dataset.scale = String(restScale);
              berry.dataset.angle = String(startAngle + 90);
              berry.dataset.baseX = String(nextX);
              berry.dataset.baseY = String(nextY);
              berry.dataset.rx = "0";
              berry.dataset.ry = "0";
              if (++done === allBerries.length) isSwitching = false;
            },
          });
      });
    };

    const onCard = (e: Event) => switchFlavor((e.currentTarget as HTMLElement).dataset.flavor as Flavor);
    cards.forEach((c) => c.addEventListener("click", onCard));
    const arrows = Array.from(scope.querySelectorAll<HTMLButtonElement>(".nav-arrow"));
    const onArrow = () => switchFlavor(current === "cherry" ? "lime" : "cherry");
    arrows.forEach((a) => a.addEventListener("click", onArrow));
    const onExternal = (e: Event) => switchFlavor((e as CustomEvent<Flavor>).detail);
    window.addEventListener(FLAVOR_EVENT, onExternal);

    /* ---------- Per-frame motion ---------- */
    allBerries.forEach((b) => {
      b.dataset.rx = "0";
      b.dataset.ry = "0";
      b.dataset.angle = String(Math.random() * 360);
      b.dataset.baseX = "0";
      b.dataset.baseY = "0";
      b.dataset.scale = "1";
      b.dataset.op = getComputedStyle(b).opacity;
    });

    const mouse = { x: 0, y: 0, px: -9999, py: -9999 };
    const cur = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
      mouse.px = e.clientX;
      mouse.py = e.clientY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(scope);

    const DUR = [5, 7, 6, 8, 5.5, 6.5, 9, 11, 10];
    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!visible) return;
      const time = Date.now() * 0.001;
      cur.x += (mouse.x - cur.x) * 0.05;
      cur.y += (mouse.y - cur.y) * 0.05;

      modelViewer.cameraOrbit = `${cur.x * 40 + switchSpin}deg ${90 + cur.y * 20}deg 380%`;

      berriesFG.style.transform = `translate(${cur.x * 60}px, ${cur.y * 60}px)`;
      berriesBG.style.transform = `translate(${cur.x * -30}px, ${cur.y * -30}px)`;
      leavesBG.style.transform = `translate(${cur.x * -15}px, ${cur.y * -15}px)`;

      if (!isSwitching) {
        allBerries.forEach((berry, i) => {
          const r = berry.getBoundingClientRect();
          const dx = mouse.px - (r.left + r.width / 2);
          const dy = mouse.py - (r.top + r.height / 2);
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          let tRx = 0;
          let tRy = 0;
          let speed = 1;
          if (dist < 400) {
            const force = (400 - dist) / 400;
            tRx = (dx / dist) * force * -80;
            tRy = (dy / dist) * force * -80;
            speed = 1 + force * 5;
          }
          let rx = parseFloat(berry.dataset.rx!) || 0;
          let ry = parseFloat(berry.dataset.ry!) || 0;
          let angle = parseFloat(berry.dataset.angle!) || 0;
          const baseX = parseFloat(berry.dataset.baseX!) || 0;
          const baseY = parseFloat(berry.dataset.baseY!) || 0;
          const scale = parseFloat(berry.dataset.scale!) || 1;
          rx += (tRx - rx) * 0.1;
          ry += (tRy - ry) * 0.1;
          angle += reduced ? 0 : 0.2 * speed;
          berry.dataset.rx = String(rx);
          berry.dataset.ry = String(ry);
          berry.dataset.angle = String(angle);

          const phase = (time + i * 0.7) * ((Math.PI * 2) / DUR[i % 9]);
          const floatY = reduced ? 0 : Math.sin(phase) * 15;
          const floatA = reduced ? 0 : Math.cos(phase) * 6;
          berry.style.transform = `translate(${rx + baseX}px, ${ry + baseY + floatY}px) rotate(${angle + floatA}deg) scale(${scale})`;
        });
      }

      leaves.forEach((leaf, i) => {
        if (reduced) return;
        const phase = (time + i * 1.2) * ((Math.PI * 2) / (10 + i * 2));
        leaf.style.transform = `translate(${Math.cos(phase * 0.5) * 15}px, ${Math.sin(phase) * 20}px) rotate(${Math.sin(phase * 0.3) * 15}deg)`;
      });
    };
    animate();

    /* ---------- Bubbles ---------- */
    const bubbles = $<HTMLElement>("#bubbles-container");
    const createBubble = () => {
      if (!visible || document.hidden) return;
      const b = document.createElement("img");
      b.src = ASSETS.bubble;
      b.alt = "";
      b.className = "bubble-img";
      b.style.width = `${Math.random() * 20 + 10}px`;
      b.style.height = "auto";
      b.style.left = `${Math.random() * 100}%`;
      b.style.bottom = "-50px";
      b.style.opacity = String(Math.random() * 0.4 + 0.2);
      const duration = Math.random() * 6 + 4;
      b.style.animation = `floatUpImg ${duration}s linear forwards`;
      bubbles.appendChild(b);
      const t = window.setTimeout(() => {
        b.remove();
        timeouts.delete(t);
      }, duration * 1000);
      timeouts.add(t);
    };
    const bubbleTimer = reduced ? 0 : window.setInterval(createBubble, 400);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      clearInterval(bubbleTimer);
      clearTimeout(fallback);
      timeouts.forEach(clearTimeout);
      io.disconnect();
      intro.kill();
      gsap.killTweensOf(allBerries);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener(FLAVOR_EVENT, onExternal);
      modelViewer.removeEventListener("load", onLoad);
      modelViewer.removeEventListener("progress", onProgress);
      cards.forEach((c) => c.removeEventListener("click", onCard));
      arrows.forEach((a) => a.removeEventListener("click", onArrow));
    };
  }, []);

  return (
    <>
      <Loader />

      <section id="top" ref={root} className="hero" aria-label="Bulla Soda Light">
        <div id="bubbles-container" />
        <div className="hero-content">
          <div className="leaves-container">
            {LEAVES.map((l) => (
              <model-viewer
                key={l.cls}
                className={`leaf ${l.cls}`}
                src={ASSETS.leaves}
                environment-image="neutral"
                exposure="1.0"
                interaction-prompt="none"
                camera-orbit={l.orbit}
              />
            ))}
          </div>

          <div className="hero-left">
            <h1 className="main-title">
              <span className="line-mask"><span>Pur</span></span>
              <span className="line-mask"><span>Zéro</span></span>
            </h1>
            <p className="description intro-fade">
              Libérez le goût vif du zéro sucre. <br />
              La fraîcheur réinventée à chaque bulle, <br />
              dans un design tout en élégance.
            </p>
            <div className="cta-group intro-fade">
              <a href="#shop" className="primary-btn">
                Acheter
                <span className="plus-icon" aria-hidden>+</span>
              </a>
            </div>
            <div className="award-badge intro-fade">
              <div className="award-icon" aria-hidden>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 15L15 18L19 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="award-text">
                <span className="award-title">PRIX DU DESIGN</span>
                <span className="award-subtitle">BOISSON PREMIUM 2025</span>
              </div>
            </div>
          </div>

          <div className="berries-container-bg">
            {BERRIES_BG.map((b) => (
              <model-viewer
                key={b.cls}
                className={`berry ${b.cls}`}
                src={ASSETS.cherry}
                environment-image="neutral"
                exposure="1.0"
                interaction-prompt="none"
                camera-orbit={b.orbit}
                loading="eager"
              />
            ))}
          </div>

          <div className="hero-center">
            <model-viewer
              id="product-model"
              src={ASSETS.can}
              alt="Canette Bulla Soda Light, modèle 3D"
              camera-controls=""
              disable-zoom=""
              shadow-intensity="0"
              environment-image="neutral"
              exposure="1.5"
              interaction-prompt="none"
              camera-orbit="0deg 90deg 380%"
              field-of-view="30deg"
              loading="eager"
              className="main-product-3d"
            />
          </div>

          <div className="berries-container">
            {BERRIES_FG.map((b) => (
              <model-viewer
                key={b.cls}
                className={`berry ${b.cls}`}
                src={ASSETS.cherry}
                environment-image="neutral"
                exposure="1.2"
                interaction-prompt="none"
                camera-orbit={b.orbit}
                loading="eager"
              />
            ))}
          </div>

          <div className="hero-right">
            <div className="product-carousel">
              <div className="carousel-cards">
                <button type="button" className="card active" data-flavor="cherry" aria-pressed="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ASSETS.canCherry} alt="" width={140} height={140} />
                  <span className="card-info">
                    <span>Zéro Cerise</span>
                    <span>2,99 €</span>
                  </span>
                </button>
                <button type="button" className="card" data-flavor="lime" aria-pressed="false">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ASSETS.canLime} alt="" width={140} height={140} />
                  <span className="card-info">
                    <span>Zéro Citron vert</span>
                    <span>2,99 €</span>
                  </span>
                </button>
              </div>
              <div className="carousel-nav intro-fade">
                <button type="button" className="nav-arrow" aria-label="Saveur précédente">←</button>
                <button type="button" className="nav-arrow" aria-label="Saveur suivante">→</button>
              </div>
            </div>
            <h2 className="side-title">
              <span className="line-mask"><span>Fraîcheur</span></span>
              <span className="line-mask"><span>Absolue</span></span>
            </h2>
          </div>
        </div>
        <div className="scroll-cue intro-fade" aria-hidden>
          DÉFILER
          <i />
        </div>
      </section>

      <div style={{ display: "none" }} aria-hidden>
        {/* eager: hidden models are otherwise never fetched */}
        <model-viewer src={ASSETS.blueberry} loading="eager" />
        <model-viewer src={ASSETS.cherry} loading="eager" />
      </div>
    </>
  );
}
