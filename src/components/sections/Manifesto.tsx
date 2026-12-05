"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/** Palavras entre *asteriscos* acendem em laranja. */
const TEXT =
  "Recuperamos *sua* *hidráulica* *100%*. Troca de *kit* *vedação*, *módulos* e *upgrade* DQ200. Especialistas em *câmbio* *automático* com diagnóstico preciso e transparência total.";

const WORDS = TEXT.split(" ").map((w) => ({ word: w.replace(/\*/g, ""), hot: w.startsWith("*") }));

/* Geometria do conjunto planetário (viewBox 1200 × 320).
   Sol no centro, 3 planetárias, anel externo — coração do câmbio automático. */
const SUN = { cx: 600, cy: 160, r: 54, teeth: 28 };
const PLANET = { r: 38, teeth: 18, count: 3, orbit: 130 };
const RING = { cx: 600, cy: 160, r: 168, root: 160, teeth: 64 };

function gearPath(cx: number, cy: number, r: number, root: number, teeth: number, pressure = 0.4) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a1 = i * step;
    const a2 = a1 + step * pressure;
    const a3 = a1 + step * (1 - pressure);
    const a4 = a1 + step;
    const cos = Math.cos;
    const sin = Math.sin;
    pts.push(
      `M ${cx + r * Number(cos(a1).toFixed(2))} ${cy + r * Number(sin(a1).toFixed(2))}`,
      `L ${cx + root * Number(cos(a2).toFixed(2))} ${cy + root * Number(sin(a2).toFixed(2))}`,
      `L ${cx + root * Number(cos(a3).toFixed(2))} ${cy + root * Number(sin(a3).toFixed(2))}`,
      `L ${cx + r * Number(cos(a4).toFixed(2))} ${cy + r * Number(sin(a4).toFixed(2))}`,
    );
  }
  return pts.join(" ") + " Z";
}

function ringPath(cx: number, cy: number, r: number, root: number, teeth: number, pressure = 0.35) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a1 = i * step;
    const a2 = a1 + step * pressure;
    const a3 = a1 + step * (1 - pressure);
    const a4 = a1 + step;
    // dentes internos (invertidos)
    const cos = Math.cos;
    const sin = Math.sin;
    pts.push(
      `M ${cx + root * Number(cos(a1).toFixed(2))} ${cy + root * Number(sin(a1).toFixed(2))}`,
      `L ${cx + r * Number(cos(a2).toFixed(2))} ${cy + r * Number(sin(a2).toFixed(2))}`,
      `L ${cx + r * Number(cos(a3).toFixed(2))} ${cy + r * Number(sin(a3).toFixed(2))}`,
      `L ${cx + root * Number(cos(a4).toFixed(2))} ${cy + root * Number(sin(a4).toFixed(2))}`,
    );
  }
  return pts.join(" ") + " Z";
}

function PlanetGears() {
  const planets = Array.from({ length: PLANET.count }, (_, i) => {
    const angle = (i / PLANET.count) * Math.PI * 2;
    const px = RING.cx + PLANET.orbit * Math.cos(angle);
    const py = RING.cy + PLANET.orbit * Math.sin(angle);
    return { px, py, angle };
  });

  return (
    <svg className="mf__drive" viewBox="0 0 1200 320" aria-hidden>
      {/* Anel externo (crown gear) */}
      <g className="mf__ring">
        <path d={ringPath(RING.cx, RING.cy, RING.r, RING.root, RING.teeth)} className="mf__teeth mf__teeth--ring" />
        <circle cx={RING.cx} cy={RING.cy} r={RING.root - 8} className="mf__hole" />
      </g>

      {/* Planetárias */}
      <g className="mf__planets">
        {planets.map((p, i) => (
          <g key={i} className="mf__planet" style={{ transformOrigin: `${p.px}px ${p.py}px` } as React.CSSProperties}>
            <path d={gearPath(p.px, p.py, PLANET.r, PLANET.r - 12, PLANET.teeth)} className="mf__teeth mf__teeth--planet" />
            <circle cx={p.px} cy={p.py} r={14} className="mf__hole" />
            <circle cx={p.px} cy={p.py} r={6} className="mf__axle" />
          </g>
        ))}
      </g>

      {/* Sol central */}
      <g className="mf__sun">
        <path d={gearPath(SUN.cx, SUN.cy, SUN.r, SUN.r - 14, SUN.teeth)} className="mf__teeth mf__teeth--sun" />
        <circle cx={SUN.cx} cy={SUN.cy} r={22} className="mf__hole" />
        <circle cx={SUN.cx} cy={SUN.cy} r={10} className="mf__axle" />
      </g>

      {/* Braço porta-planetárias (carrier) - linhas indicativas */}
      <g className="mf__carrier" strokeWidth={3} strokeLinecap="round">
        {planets.map((p) => (
          <line key={p.px} x1={SUN.cx} y1={SUN.cy} x2={p.px} y2={p.py} className="mf__arm" />
        ))}
      </g>
    </svg>
  );
}

/**
 * Manifesto: o texto acende palavra a palavra e, embaixo, o conjunto planetário
 * gira conforme a rolagem — sol, planetárias e anel na relação real:
 * rolar a página é literalmente fazer o câmbio funcionar.
 */
export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;

      gsap.fromTo(
        ".mf__word",
        { opacity: 0.13 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: { trigger: ".mf__text", start: "top 82%", end: "bottom 55%", scrub: 0.8 },
        },
      );

      gsap.fromTo(
        ".mf__word.is-hot",
        { color: "var(--ink)" },
        {
          color: "var(--accent)",
          stagger: 0.12,
          ease: "none",
          scrollTrigger: { trigger: ".mf__text", start: "top 70%", end: "bottom 50%", scrub: 0.8 },
        },
      );

      const turns = 2.2;
      // Relação: sol (28 dentes) -> planetária (18) -> anel (64)
      // Sol gira 1 volta, planetária gira 28/18, anel gira 28/64 na direção oposta
      const sunToPlanet = SUN.teeth / PLANET.teeth;
      const sunToRing = SUN.teeth / RING.teeth;
      const carrierRatio = SUN.teeth / (SUN.teeth + RING.teeth);

      gsap
        .timeline({
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 },
          defaults: { ease: "none" },
        })
        .fromTo(".mf__sun", { rotation: 0, svgOrigin: `${SUN.cx} ${SUN.cy}` }, { rotation: 360 * turns }, 0)
        .fromTo(
          ".mf__planet",
          { rotation: 0 },
          { rotation: 360 * turns * sunToPlanet },
          0,
        )
        .fromTo(
          ".mf__ring",
          { rotation: 0, svgOrigin: `${RING.cx} ${RING.cy}` },
          { rotation: -360 * turns * sunToRing },
          0,
        )
        .fromTo(
          ".mf__carrier",
          { rotation: 0, svgOrigin: `${SUN.cx} ${SUN.cy}` },
          { rotation: 360 * turns * carrierRatio },
          0,
        );

      gsap.from(".mf__sign > *", {
        y: 24,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 1,
        ease: "apple",
        scrollTrigger: { trigger: ".mf__sign", start: "top 88%" },
      });
    },
    { scope: root },
  );

  return (
    <section className="mf" ref={root} aria-label="Nosso compromisso">
      <div className="container">
        <p className="eyebrow">Pastorelli Automatic · São Paulo – SP</p>
        <h2 className="mf__text">
          {WORDS.map((w, i) => (
            <span key={i} className={`mf__word${w.hot ? " is-hot" : ""}`}>
              {w.word}{" "}
            </span>
          ))}
        </h2>
      </div>
      <div className="mf__drive-wrap">
        <PlanetGears />
      </div>
      <div className="container mf__sign">
        <span className="mf__sign-line" />
        <p>
          <b>Role a página.</b> O conjunto planetário gira.
        </p>
        <p className="mf__ratio">Relação Sol 28 · Planeta 18 · Anel 64</p>
      </div>
    </section>
  );
}