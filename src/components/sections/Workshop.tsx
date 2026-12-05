"use client";

import { useRef } from "react";

import { ArrowUpRight, BoltIcon, ShieldIcon, WhatsAppIcon, WrenchIcon, GaugeIcon } from "@/components/ui/Icons";
import { waLink } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { isFinePointer, prefersReducedMotion } from "@/lib/motion";

const TILES = [
  {
    cls: "ws__tile--big",
    img: "/images/vedacao1.jpg",
    k: "Diagnóstico",
    title: "Bancada de diagnóstico HIL",
    text: "Scanner ODIS/VCDS/Launch, teste de pressão hidráulica 16 canais, osciloscópio. Leitura completa do TCU em tempo real.",
  },
  {
    cls: "ws__tile--tall",
    img: "/images/vedacao2.jpg",
    k: "Vedação",
    title: "Kit vedação DQ200/250/381",
    text: "Peças originais Viton/PTFE. Troca em 2h com óleo homologado e adaptação de embreagens. Garantia 12 meses.",
  },
  {
    cls: "",
    img: "/images/vedacao3.jpg",
    k: "Módulos",
    title: "Reparo TCU/ECU mecatrônico",
    text: "Bancada HIL, reparo SMD, clonagem, flash firmware. VW/Audi, Ford, GM, Hyundai/Kia, ZF, Aisin, Mercedes.",
  },
  {
    cls: "",
    img: "/images/vedacao4.jpg",
    k: "Lubrificantes",
    title: "Óleos homologados VW OEM",
    text: "G 052 182 A2, G 055 529 A2, G 052 536. Filtros Mahle/Mann. Estoque próprio para preventiva no mesmo dia.",
  },
  {
    cls: "ws__tile--wide",
    img: "/images/vedacao5.jpg",
    k: "Estrutura",
    title: "Elevadores, ferramentas OEM, estoque",
    text: "2 elevadores 4t, jogo de ferramentas especiais DSG, prensa hidráulica, bancada limpa para mecatrônica. Peças a pronta entrega.",
  },
];

/**
 * Nossa Oficina em bento: os blocos se revelam como persianas (clip-path) com a
 * foto assentando por dentro; no mouse, uma luz laranja segue o cursor
 * pelas bordas de todos os blocos ao mesmo tempo.
 */
export function Workshop() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (!prefersReducedMotion()) {
        gsap.from(".ws__head > *", {
          y: 50,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 1,
          ease: "apple",
          scrollTrigger: { trigger: el, start: "top 75%" },
        });
        gsap.utils.toArray<HTMLElement>(".ws__tile", el).forEach((t, i) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: t, start: "top 88%" } });
          const img = t.querySelector("img");
          tl.fromTo(t, { clipPath: "inset(100% 0% 0% 0% round 22px)" }, { clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.2, ease: "expo.out", delay: (i % 3) * 0.06 });
          if (img) tl.fromTo(img, { scale: 1.35, yPercent: 8 }, { scale: 1, yPercent: 0, duration: 1.6, ease: "expo.out" }, 0);
          tl.from(t.querySelectorAll(".ws__txt > *"), { y: 30, autoAlpha: 0, stagger: 0.06, duration: 0.8, ease: "apple" }, 0.35);
        });
      }

      if (isFinePointer()) {
        const grid = el.querySelector<HTMLElement>(".ws__grid")!;
        const onMove = (e: PointerEvent) => {
          grid.querySelectorAll<HTMLElement>(".ws__tile").forEach((t) => {
            const r = t.getBoundingClientRect();
            t.style.setProperty("--sx", `${e.clientX - r.left}px`);
            t.style.setProperty("--sy", `${e.clientY - r.top}px`);
          });
        };
        grid.addEventListener("pointermove", onMove);
        return () => grid.removeEventListener("pointermove", onMove);
      }
    },
    { scope: root },
  );

  return (
    <section className="ws" id="oficina" ref={root} aria-label="Nossa oficina">
      <div className="container">
        <header className="ws__head">
          <p className="eyebrow">Nossa estrutura</p>
          <h2 className="section-title">
            Oficina <em>especializada 100%</em>
          </h2>
          <p className="lead">
            Só câmbio automático. Diagnóstico preciso, peças originais, ferramentas OEM e a transparência que seu carro merece. Sem troca desnecessária.
          </p>
        </header>

        <div className="ws__grid">
          {TILES.map((t) => (
            <article className={`ws__tile ${t.cls}`} key={t.title}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.img} alt="" loading="lazy" />
              <span className="ws__shade" />
              <span className="ws__glow" aria-hidden />
              <div className="ws__txt">
                <span className="ws__k">{t.k}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            </article>
          ))}

          <article className="ws__tile ws__tile--cta">
            <span className="ws__glow" aria-hidden />
            <div className="ws__txt">
              <span className="ws__icons">
                <WrenchIcon /> <GaugeIcon /> <ShieldIcon />
              </span>
              <h3>Agende seu diagnóstico</h3>
              <p>Mande o modelo do carro e o sintoma. Retornamos com horário e prévia do que será verificado.</p>
              <a className="btn btn--orange" href={waLink("Olá! Quero agendar diagnóstico do câmbio automático")} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Agendar <ArrowUpRight width={16} height={16} />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}