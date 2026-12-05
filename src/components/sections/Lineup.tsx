"use client";

import { useRef } from "react";

import { scrollToTarget } from "@/components/effects/SmoothScroll";
import { ArrowUpRight } from "@/components/ui/Icons";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

export interface ServiceCategory {
  id: string;
  label: string;
  short: string;
  blurb: string;
  cover: string;
}

export const SERVICES: ServiceCategory[] = [
  {
    id: "vedacao",
    label: "Kit Vedação Hidráulica",
    short: "Vedação",
    blurb: "Troca completa do kit vedação mecatrônica DQ200/DQ250/DQ381. Peças Viton/PTFE originais. Resolve vazamentos, trancos e falhas de pressão.",
    cover: "/images/vedacao1.jpg",
  },
  {
    id: "modulos",
    label: "Módulos TCU/ECU",
    short: "Módulos",
    blurb: "Diagnóstico, reparo, clonagem e programação de módulos mecatrônicos. VW/Audi, Ford, GM, Hyundai/Kia, ZF, Aisin, Mercedes.",
    cover: "/images/vedacao2.jpg",
  },
  {
    id: "upgrade",
    label: "Upgrade DQ200 Reforçado",
    short: "Upgrade",
    blurb: "Kit reforçado com solenoides alta performance, corpo de válvulas usinado, vedação Viton e discos carbono-carbono. Para uso severo.",
    cover: "/images/vedacao3.jpg",
  },
  {
    id: "conversor",
    label: "Conversor de Torque",
    short: "Conversor",
    blurb: "Retífica, balanceamento e troca do conversor de torque. Resolve trepidação, superaquecimento e perda de multiplicação.",
    cover: "/images/vedacao4.jpg",
  },
  {
    id: "preventiva",
    label: "Manutenção Preventiva",
    short: "Preventiva",
    blurb: "Troca de óleo homologado (VW G 052 182 / G 055 529), filtro, adaptação de embreagens e teste dinâmico. A cada 60.000 km.",
    cover: "/images/vedacao5.jpg",
  },
  {
    id: "diagnostico",
    label: "Diagnóstico Completo",
    short: "Diagnóstico",
    blurb: "Leitura de códigos, teste de pressão hidráulica, adaptação de embreagens, teste dinâmico e laudo técnico. Sem troca desnecessária.",
    cover: "/images/vedacao6.jpg",
  },
];

export const FILTER_EVENT = "service:filter";

export function requestServiceFilter(id: string) {
  window.dispatchEvent(new CustomEvent(FILTER_EVENT, { detail: id }));
  scrollToTarget("#servicos-detalhe", -70);
}

/**
 * Nossos Serviços: a seção prende e a rolagem vertical vira um trilho
 * horizontal de categorias. Os cards entortam com a velocidade (skew) e as
 * fotos deslizam por dentro da moldura em sentido contrário (parallax).
 */
export function Lineup() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const track = el.querySelector<HTMLElement>(".ln__track")!;
      const bar = el.querySelector<HTMLElement>(".ln__bar-fill")!;
      const counter = el.querySelector<HTMLElement>(".ln__count b")!;
      const cards = gsap.utils.toArray<HTMLElement>(".ln__card", el);

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const setHeight = () => {
        el.style.height = `${distance() + window.innerHeight}px`;
      };
      setHeight();

      const skewTo = gsap.quickTo(cards, "skewX", { duration: 0.5, ease: "power3.out" });
      // quando a rolagem para, os cards voltam a ficar retos
      const settle = gsap.delayedCall(0.12, () => skewTo(0)).pause();

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onRefreshInit: setHeight,
            onUpdate: (self) => {
              skewTo(gsap.utils.clamp(-7, 7, self.getVelocity() / -320));
              settle.restart(true);
              const n = Math.min(cards.length, Math.floor(self.progress * cards.length) + 1);
              counter.textContent = String(n).padStart(2, "0");
            },
          },
        })
        .to(track, { x: () => -distance() }, 0)
        .fromTo(bar, { scaleX: 0 }, { scaleX: 1 }, 0)
        .fromTo(".ln__media img", { xPercent: -10 }, { xPercent: 10 }, 0);

      gsap.from(".ln__head > *", {
        y: 50,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 1,
        ease: "apple",
        scrollTrigger: { trigger: el, start: "top 75%" },
      });

      gsap.from(cards, {
        y: 120,
        rotation: 4,
        autoAlpha: 0,
        stagger: 0.07,
        duration: 1.2,
        ease: "apple",
        scrollTrigger: { trigger: el, start: "top 60%" },
      });

      const onResize = () => ScrollTrigger.refresh();
      window.addEventListener("orientationchange", onResize);
      return () => window.removeEventListener("orientationchange", onResize);
    },
    { scope: root },
  );

  return (
    <section className="ln" id="servicos" ref={root} aria-label="Nossos serviços">
      <div className="ln__pin">
        <header className="ln__head container">
          <div>
            <p className="eyebrow">Nossos serviços</p>
            <h2 className="section-title">
              Um serviço para <em>cada necessidade</em>
            </h2>
          </div>
          <div className="ln__meta">
            <span className="ln__count">
              <b>01</b> / {String(SERVICES.length).padStart(2, "0")}
            </span>
            <span className="ln__bar">
              <span className="ln__bar-fill" />
            </span>
          </div>
        </header>

        <div className="ln__track">
          {SERVICES.map((c, i) => (
            <button key={c.id} className="ln__card" onClick={() => requestServiceFilter(c.id)} data-cursor="Ver">
              <span className="ln__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.cover} alt="" loading="lazy" />
              </span>
              <span className="ln__shade" />
              <span className="ln__num">{String(i + 1).padStart(2, "0")}</span>
              <span className="ln__body">
                <span className="ln__name">{c.label}</span>
                <span className="ln__blurb">{c.blurb}</span>
                <span className="ln__go">
                  Saiba mais
                  <span className="ln__arrow">
                    <ArrowUpRight width={18} height={18} />
                  </span>
                </span>
              </span>
            </button>
          ))}
          <button className="ln__card ln__card--all" onClick={() => requestServiceFilter("todos")}>
            <span className="ln__all-title display">
              Ver
              <br />
              <em>todos</em>
            </span>
            <span className="ln__go">
              Todos os serviços
              <span className="ln__arrow">
                <ArrowUpRight width={18} height={18} />
              </span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}