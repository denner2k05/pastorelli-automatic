"use client";

import { useRef, useState } from "react";

import { PlusIcon } from "@/components/ui/Icons";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

const FAQ = [
  {
    q: "Preciso trocar o câmbio todo ou dá pra reparar?",
    a: "Na maioria dos casos, reparamos. Vazamento de mecatrônica, solenoides, kit vedação, corpo de válvulas, conversor de torque e módulos TCU têm reparo. Só indicamos troca quando o custo do reparo passa do valor de um câmbio remanufaturado com garantia — e mostramos o laudo técnico antes.",
  },
  {
    q: "Quanto tempo leva o diagnóstico e o reparo?",
    a: "Diagnóstico completo: 1 a 2 horas (scanner, pressão hidráulica, teste dinâmico, laudo). Reparo de kit vedação: ~2h. Módulo TCU: 24-48h em bancada. Upgrade DQ200: 4-6h. Conversor: 1 dia. Preventiva: 1h. Agendamos no WhatsApp e combinamos a entrega.",
  },
  {
    q: "Como sei se é vazamento de mecatrônica ou do conversor?",
    a: "O diagnóstico de pressão hidráulica (16 canais) diferencia: pressão baixa na linha principal + óleo no respiro = mecatrônica. Pressão normal mas superaquecimento + trepidação = conversor. O laudo técnico mostra exatamente de onde vem o vazamento.",
  },
  {
    q: "Vocês parcelam e atendem outras cidades?",
    a: "Sim. Pix, cartão de crédito (até 12x) e boleto para empresas. Atendemos São Paulo capital, Grande SP e interior — o carro pode vir de guincho ou levamos e trazemos (consulte condições). O orçamento final só sai após diagnóstico presencial.",
  },
  {
    q: "Fazem manutenção preventiva de DSG / Powershift / ZF / Aisin?",
    a: "Fazemos. Troca de óleo OEM (VW G 052 182 / G 055 529, Ford XT-11-QDC, GM 88865600, etc.), filtro original, limpeza do cárter, adaptação de embreagens (ponto de beijo) e teste dinâmico. Intervalo: 60.000 km ou 4 anos. Agende pela WhatsApp.",
  },
  {
    q: "O que é o 'upgrade DQ200' e vale a pena?",
    a: "É kit reforçado para quem anda forte: solenoides Siemens/Vitesco de resposta rápida, corpo de válvulas usinado CNC (canais otimizados), discos de embreagem carbono-carbono (K1/K2) e vedação 100% Viton. Stage 2 = rua/esporádico track. Stage 3 = pista constante. Aumenta vida útil e consistência de troca. Só indicamos após avaliar o uso do carro.",
  },
];

/** Perguntas frequentes com abertura em altura animada. */
export function Faq() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".fq__item", {
        y: 40,
        autoAlpha: 0,
        stagger: 0.07,
        duration: 0.9,
        ease: "apple",
        scrollTrigger: { trigger: ".fq__list", start: "top 85%" },
      });
    },
    { scope: root },
  );

  const toggle = (i: number) => {
    const el = root.current;
    if (!el) return;
    const next = open === i ? null : i;
    el.querySelectorAll<HTMLElement>(".fq__a").forEach((a, k) => {
      const show = k === next;
      gsap.to(a, {
        height: show ? "auto" : 0,
        duration: 0.6,
        ease: "apple",
        onComplete: k === i ? () => ScrollTrigger.refresh() : undefined,
      });
    });
    setOpen(next);
  };

  return (
    <section className="fq" ref={root} aria-label="Perguntas frequentes">
      <div className="container fq__wrap">
        <header>
          <p className="eyebrow">Dúvidas</p>
          <h2 className="section-title">
            Antes do <em>diagnóstico</em>
          </h2>
        </header>
        <ul className="fq__list">
          {FAQ.map((f, i) => (
            <li className={`fq__item${open === i ? " is-open" : ""}`} key={f.q}>
              <button className="fq__q" onClick={() => toggle(i)} aria-expanded={open === i}>
                <span>{f.q}</span>
                <span className="fq__icon">
                  <PlusIcon />
                </span>
              </button>
              <div className="fq__a" style={{ height: i === 0 ? "auto" : 0 }}>
                <p>{f.a}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}