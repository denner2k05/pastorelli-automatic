"use client";

import { useRef } from "react";

import { InstagramIcon } from "@/components/ui/Icons";
import { SITE } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOBILE_QUERY, prefersReducedMotion } from "@/lib/motion";

const CASES = [
  { src: "/images/vedacao1.jpg", cap: "Kit Vedação DQ200 · Vazamento mecatrônica resolvido" },
  { src: "/images/vedacao2.jpg", cap: "Kit Vedação DQ250 · Trancos 1-2 + solenoides" },
  { src: "/images/vedacao3.jpg", cap: "Upgrade DQ200 · Solenoides alta performance" },
  { src: "/images/vedacao4.jpg", cap: "Conversor de Torque · Retífica + balanceamento" },
  { src: "/images/vedacao5.jpg", cap: "Preventiva DSG · Óleo homologado + adaptação" },
  { src: "/images/vedacao6.jpg", cap: "Diagnóstico Completo · Scanner + pressão + laudo" },
  { src: "/images/vedacao1.jpg", cap: "Kit Vedação DQ381 · Peças Viton/PTFE originais" },
  { src: "/images/vedacao2.jpg", cap: "Módulo TCU · Reparo SMD + clonagem + flash" },
  { src: "/images/vedacao3.jpg", cap: "PowerShift · Vedação corpo de válvulas" },
  { src: "/images/vedacao4.jpg", cap: "ZF 8HP · Upgrade solenoides + corpo usinado" },
];

const STATS = [
  { value: 500, decimals: 0, suffix: "+", label: "câmbios diagnosticados" },
  { value: 120, decimals: 0, suffix: "+", label: "kits vedação DQ200/250" },
  { value: 85, decimals: 0, suffix: "+", label: "módulos TCU reparados" },
  { value: 100, decimals: 0, suffix: "%", label: "transparência no laudo" },
];

/**
 * Casos Resolvidos: os casos formam um anel 3D que gira com a
 * rolagem enquanto o título fica no centro. Abaixo, os números contam do zero.
 */
export function Community() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const reduce = prefersReducedMotion();
      const ring = el.querySelector<HTMLElement>(".cm__ring")!;
      const cards = gsap.utils.toArray<HTMLElement>(".cm__card", el);
      const step = 360 / cards.length;

      const layout = () => {
        const mobile = window.matchMedia(MOBILE_QUERY).matches;
        const w = cards[0].offsetWidth;
        const radius = Math.round((w / 2) / Math.tan(Math.PI / cards.length)) + (mobile ? 18 : 40);
        cards.forEach((c, i) => {
          c.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
        });
      };
      layout();
      window.addEventListener("resize", layout);

      /* as fotos que passam por trás do cilindro escurecem — profundidade */
      const shade = () => {
        const rot = Number(gsap.getProperty(ring, "rotationY")) || 0;
        cards.forEach((c, i) => {
          const facing = Math.cos(((i * step + rot) * Math.PI) / 180);
          c.style.filter = `brightness(${(0.28 + 0.72 * Math.max(0, facing)).toFixed(3)})`;
        });
      };

      if (!reduce) {
        gsap
          .timeline({
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 },
            defaults: { ease: "none" },
            onUpdate: shade,
          })
          .fromTo(ring, { rotationY: 40, rotationX: -16 }, { rotationY: -220, rotationX: -4 }, 0);
        shade();

        gsap.from(".cm__center > *", {
          y: 50,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 1,
          ease: "apple",
          scrollTrigger: { trigger: ".cm__stage", start: "top 70%" },
        });
      }

      el.querySelectorAll<HTMLElement>(".cm__num").forEach((n) => {
        const target = Number(n.dataset.value);
        const dec = Number(n.dataset.decimals);
        const obj = { v: reduce ? target : 0 };
        const fmt = () => (n.textContent = obj.v.toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec }));
        fmt();
        if (reduce) return;
        gsap.to(obj, {
          v: target,
          duration: 2,
          ease: "power3.out",
          onUpdate: fmt,
          scrollTrigger: { trigger: n, start: "top 90%" },
        });
      });

      return () => window.removeEventListener("resize", layout);
    },
    { scope: root },
  );

  return (
    <section className="cm grain" id="casos" ref={root} aria-label="Casos resolvidos">
      <div className="cm__stage">
        <div className="cm__scene" aria-hidden>
          <div className="cm__ring">
            {CASES.map((c) => (
              <figure className="cm__card" key={c.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.src} alt="" loading="lazy" />
                <figcaption>{c.cap}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="cm__center">
          <p className="eyebrow eyebrow--light">Casos reais · {SITE.handle}</p>
          <h2 className="section-title">
            Quem confia <em>recomenda</em>
          </h2>
          <a className="btn btn--ghost-light" href={SITE.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> Ver mais no Instagram
          </a>
        </div>
      </div>

      <div className="container">
        <ul className="cm__stats">
          {STATS.map((s) => (
            <li key={s.label}>
              <span className="cm__val">
                <span className="cm__num" data-value={s.value} data-decimals={s.decimals}>
                  0
                </span>
                {s.suffix}
              </span>
              <span className="cm__label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}