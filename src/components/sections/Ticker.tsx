"use client";

import { useRef } from "react";

import { Chainring } from "@/components/brand/Chainring";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

const ROW_A = ["VW/Audi DSG DQ200/DQ250/DQ381", "Ford PowerShift 6DCT250/450", "GM 6T40/45/50", "Hyundai/Kia DCT", "ZF 6HP/8HP/9HP", "Aisin TF-80/81SC", "Mercedes 7G/9G-Tronic"];
const ROW_B = ["Kit Vedação Hidráulica", "Módulos TCU/ECU Reparo", "Upgrade DQ200 Reforçado", "Corpo de Válvulas", "Solenoides Originais", "Óleo Homologado", "Diagnóstico Completo"];

function Row({ items, className }: { items: string[]; className: string }) {
  const content = (
    <>
      {items.map((t) => (
        <span className="tick__item" key={t}>
          {t}
          <Chainring className="tick__ring" teeth={20} />
        </span>
      ))}
    </>
  );
  return (
    <div className={`tick__row ${className}`}>
      <div className="tick__track">
        <div className="tick__group">{content}</div>
        <div className="tick__group" aria-hidden>
          {content}
        </div>
      </div>
    </div>
  );
}

/**
 * Duas fitas cruzadas, como faixas de largada. Cada uma corre num sentido e
 * a velocidade da rolagem empurra (e inverte) as duas, com um leve skew —
 * a página "pega embalo" junto com quem rola.
 */
export function Ticker() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;

      const tracks = gsap.utils.toArray<HTMLElement>(".tick__track", el);
      const state = tracks.map((t, i) => ({
        el: t,
        x: 0,
        dir: i === 0 ? -1 : 1,
        width: 0,
        setX: gsap.quickSetter(t, "x", "px"),
        setSkew: gsap.quickSetter(t, "skewX", "deg"),
      }));

      const measure = () =>
        state.forEach((s) => (s.width = (s.el.firstElementChild as HTMLElement).offsetWidth));
      measure();

      let boost = 0;
      let skew = 0;
      let inView = false;

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (inView = self.isActive),
        onRefresh: measure,
        onUpdate: (self) => {
          const v = self.getVelocity();
          boost = gsap.utils.clamp(-14, 14, v / 160);
          if (Math.abs(v) > 40) {
            const d = v > 0 ? 1 : -1;
            state[0].dir = -d;
            state[1].dir = d;
          }
        },
      });

      const tick = (_t: number, dt: number) => {
        if (!inView) return;
        const f = dt / 16.67;
        boost *= 0.93;
        skew += (gsap.utils.clamp(-8, 8, boost * 0.7) - skew) * 0.12;
        state.forEach((s, i) => {
          if (!s.width) return;
          s.x += s.dir * (1.1 + Math.abs(boost)) * f;
          s.x = gsap.utils.wrap(-s.width, 0, s.x);
          s.setX(s.x);
          s.setSkew(i === 0 ? skew : -skew);
        });
      };
      gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
        st.kill();
      };
    },
    { scope: root },
  );

  return (
    <div className="tick" ref={root} aria-label="Marcas e serviços Pastorelli Automatic">
      <Row items={ROW_A} className="tick__row--a" />
      <Row items={ROW_B} className="tick__row--b" />
    </div>
  );
}