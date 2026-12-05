"use client";

import { useRef, useState } from "react";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/* posições relativas ao corte transversal DQ200 (1600 × 1200) */
const SPOTS = [
  { x: 0.15, y: 0.28, title: "Kit Vedação Mecatrônica", text: "Vedação completa do corpo de válvulas. Viton + PTFE. Resolve vazamentos e perda de pressão." },
  { x: 0.28, y: 0.52, title: "Solenoides de Pressão", text: "Controle preciso de pressão das embreagens K1/K2. Original ou reforçado para alta performance." },
  { x: 0.45, y: 0.38, title: "Corpo de Válvulas", text: "Cérebro hidráulico do DSG. Canais usinados, válvulas reguladoras e acumuladores." },
  { x: 0.62, y: 0.22, title: "Embreagem K1 (Ímpar)", text: "Engata 1ª, 3ª, 5ª, 7ª e ré. Discos de fricção e aço. Desgaste = trancos." },
  { x: 0.78, y: 0.55, title: "Embreagem K2 (Par)", text: "Engata 2ª, 4ª, 6ª. Mesmo princípio da K1. Upgrade com discos carbono-carbono disponível." },
  { x: 0.52, y: 0.78, title: "Módulo Mecatrônico (TCU)", text: "Unidade de controle integrada. Reparo, clonagem e programação. Firmware atualizado." },
];

const SWEEP_START = 0.08;
const SWEEP_END = 0.78;

/**
 * Raio-X do DQ200: um scanner varre o corte transversal e, por onde passa,
 * a foto vira o diagrama técnico (blueprint laranja). Cada componente
 * acende quando a linha passa por ele — rolando de volta, tudo se remonta.
 */
export function XRay() {
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(-1);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const spots = q<HTMLElement>(".xr__spot");

      if (prefersReducedMotion()) {
        gsap.set(".xr__photo", { clipPath: "inset(0 0 0 100%)" });
        gsap.set(".xr__blue", { clipPath: "inset(0 0% 0 0)" });
        gsap.set(".xr__scan", { autoAlpha: 0 });
        spots.forEach((s) => s.classList.add("is-on"));
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: (self) => {
            const s = (self.progress - SWEEP_START) / (SWEEP_END - SWEEP_START);
            let n = -1;
            SPOTS.forEach((sp, i) => {
              if (s >= sp.x) n = i;
            });
            setCurrent(n);
            const pct = el.querySelector(".xr__pct");
            if (pct) pct.textContent = `${Math.round(Math.min(Math.max(s, 0), 1) * 100)}%`;
          },
        },
      });

      tl.to({}, { duration: 1 }, 0);
      const dur = SWEEP_END - SWEEP_START;
      tl.fromTo(".xr__scan", { left: "0%", autoAlpha: 0 }, { left: "100%", duration: dur }, SWEEP_START)
        .to(".xr__scan", { autoAlpha: 1, duration: 0.03 }, SWEEP_START)
        .to(".xr__scan", { autoAlpha: 0, duration: 0.04 }, SWEEP_END - 0.02)
        .fromTo(".xr__blue", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: dur }, SWEEP_START)
        .fromTo(".xr__photo", { clipPath: "inset(0 0 0 0%)" }, { clipPath: "inset(0 0 0 100%)", duration: dur }, SWEEP_START)
        .fromTo(".xr__cta", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.1, ease: "power2.out" }, SWEEP_END + 0.05);

      spots.forEach((spot, i) => {
        const at = SWEEP_START + SPOTS[i].x * dur;
        tl.fromTo(spot.querySelector(".xr__dot"), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.03, ease: "back.out(3)" }, at)
          .fromTo(spot.querySelector(".xr__lead"), { scaleX: 0 }, { scaleX: 1, duration: 0.04, ease: "power2.out" }, at + 0.01)
          .fromTo(
            spot.querySelector(".xr__card"),
            { autoAlpha: 0, clipPath: "inset(0 0 100% 0)" },
            { autoAlpha: 1, clipPath: "inset(0 0 0% 0)", duration: 0.05, ease: "power2.out" },
            at + 0.03,
          );
      });

      gsap.from(".xr__head > *", {
        y: 40,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 1,
        ease: "apple",
        scrollTrigger: { trigger: el, start: "top 70%" },
      });

      ScrollTrigger.refresh();
    },
    { scope: root },
  );

  const cur = current >= 0 ? SPOTS[current] : null;

  return (
    <section className="xr" ref={root} aria-label="Raio-X do Câmbio DQ200">
      <div className="xr__pin">
        <div className="xr__grid" aria-hidden />
        <header className="xr__head">
          <p className="eyebrow eyebrow--light">Raio-X · Câmbio DSG DQ200</p>
          <h2 className="section-title">
            Por dentro <em>da mecatrônica</em>
          </h2>
        </header>

        <div className="xr__stage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="xr__blue" src="/images/scanner.jpg" alt="Carro azul — vista técnica" width={1600} height={1200} loading="lazy" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="xr__photo" src="/images/scanner.jpg" alt="Carro azul" width={1600} height={1200} loading="lazy" />

          <div className="xr__scan" aria-hidden>
            <span className="xr__scan-tag">
              SCAN <b className="xr__pct">0%</b>
            </span>
          </div>

          {SPOTS.map((s, i) => (
            <div
              key={s.title}
              className={`xr__spot${s.x > 0.5 ? " is-right" : ""}${current === i ? " is-current" : ""}`}
              style={{ left: `${s.x * 100}%`, top: `${s.y * 100}%` }}
            >
              <span className="xr__dot">
                <b>{i + 1}</b>
              </span>
              <span className="xr__lead" />
              <span className="xr__card">
                <strong>{s.title}</strong>
                <span>{s.text}</span>
              </span>
            </div>
          ))}
        </div>

        <div className="xr__mobile" aria-live="polite">
          <span className="xr__mobile-n">{cur ? `0${current + 1}` : "00"}/06</span>
          <div>
            <strong>{cur ? cur.title : "Role para escanear"}</strong>
            <span>{cur ? cur.text : "A linha laranja revela cada componente do DQ200."}</span>
          </div>
        </div>

        <div className="xr__cta">
          <a className="btn btn--orange" href="/api/whatsapp?msg=Olá! Quero agendar diagnóstico do meu câmbio DSG" target="_blank" rel="noopener noreferrer">
            Agendar diagnóstico
          </a>
        </div>
      </div>
    </section>
  );
}