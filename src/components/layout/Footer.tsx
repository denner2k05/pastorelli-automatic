"use client";

import { useRef } from "react";

import { Logo } from "@/components/brand/Logo";
import { scrollToTarget } from "@/components/effects/SmoothScroll";
import { requestServiceFilter } from "@/components/sections/Lineup";
import { ArrowUpRight, ClockIcon, InstagramIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { SERVICE_CATEGORIES } from "@/data/products";
import { NAV, SITE, waLink } from "@/data/site";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { isFinePointer, prefersReducedMotion } from "@/lib/motion";

/**
 * Fechamento: faixa laranja com o botão-selo do WhatsApp (texto circular
 * girando e atração magnética) e o rodapé com o nome da loja em tipo
 * gigante, que sobe letra a letra conforme você chega no fim da página.
 */
export function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const reduce = prefersReducedMotion();

      if (!reduce) {
        const split = SplitText.create(".ft__giant", { type: "chars", charsClass: "ft__char" });
        gsap.fromTo(
          split.chars,
          { yPercent: 110 },
          {
            yPercent: 0,
            stagger: 0.04,
            ease: "none",
            scrollTrigger: { trigger: ".ft__giant", start: "top bottom", end: "bottom bottom", scrub: 0.6 },
          },
        );

        const cta = SplitText.create(".fc__title", { type: "lines,words", mask: "lines", linesClass: "split-line" });
        gsap.from(cta.words, {
          yPercent: 110,
          stagger: 0.04,
          duration: 1.1,
          ease: "apple",
          scrollTrigger: { trigger: ".fc", start: "top 70%" },
        });
        gsap.from(".fc__seal", {
          scale: 0.4,
          rotation: -120,
          autoAlpha: 0,
          duration: 1.4,
          ease: "apple",
          scrollTrigger: { trigger: ".fc", start: "top 65%" },
        });
      }

      const seal = el.querySelector<HTMLElement>(".fc__seal");
      if (seal && isFinePointer() && !reduce) {
        const x = gsap.quickTo(seal, "x", { duration: 0.6, ease: "power3.out" });
        const y = gsap.quickTo(seal, "y", { duration: 0.6, ease: "power3.out" });
        const zone = el.querySelector<HTMLElement>(".fc")!;
        const move = (e: PointerEvent) => {
          const r = seal.getBoundingClientRect();
          const cx = r.left + r.width / 2 - (Number(gsap.getProperty(seal, "x")) || 0);
          const cy = r.top + r.height / 2 - (Number(gsap.getProperty(seal, "y")) || 0);
          const dx = e.clientX - cx;
          const dy = e.clientY - cy;
          const near = Math.hypot(dx, dy) < r.width;
          x(near ? dx * 0.35 : 0);
          y(near ? dy * 0.35 : 0);
        };
        const leave = () => {
          x(0);
          y(0);
        };
        zone.addEventListener("pointermove", move);
        zone.addEventListener("pointerleave", leave);
        return () => {
          zone.removeEventListener("pointermove", move);
          zone.removeEventListener("pointerleave", leave);
        };
      }
    },
    { scope: root },
  );

  return (
    <footer className="ft" id="contato" ref={root}>
      <div className="fc">
        <div className="container fc__inner">
          <h2 className="fc__title display">
            Seu diagnóstico está a <em>uma mensagem</em> de distância
          </h2>
          <a className="fc__seal" href={waLink("Olá! Quero agendar diagnóstico do câmbio automático")} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp">
            <svg viewBox="0 0 200 200" className="fc__seal-text" aria-hidden>
              <defs>
                <path id="seal-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text>
                <textPath href="#seal-circle" textLength="486" lengthAdjust="spacing">
                  FALE COM A GENTE • WHATSAPP • PASTORELLI AUTOMATIC •
                </textPath>
              </text>
            </svg>
            <span className="fc__seal-core">
              <WhatsAppIcon width={34} height={34} />
            </span>
          </a>
        </div>
      </div>

      <div className="ft__main">
        <div className="container ft__grid">
          <div className="ft__brand">
            <Logo tone="dark" className="ft__logo" />
            <p>{SITE.slogan}.</p>
            <div className="ft__social">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          <nav className="ft__col" aria-label="Navegação do rodapé">
            <h3>Navegue</h3>
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(n.href);
                }}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <nav className="ft__col" aria-label="Serviços">
            <h3>Serviços</h3>
            {SERVICE_CATEGORIES.map((c) => (
              <a
                key={c.id}
                href="#servicos"
                onClick={(e) => {
                  e.preventDefault();
                  requestServiceFilter(c.id);
                }}
              >
                {c.label}
              </a>
            ))}
          </nav>

          <div className="ft__col">
            <h3>Visite</h3>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="ft__line">
              <PinIcon />
              <span>
                {SITE.address}
                <br />
                {SITE.city}
              </span>
            </a>
            <span className="ft__line">
              <ClockIcon />
              <span>
                {SITE.hours.map((h) => (
                  <span key={h.days} className="ft__hour">
                    {h.days}: {h.time}
                  </span>
                ))}
              </span>
            </span>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="ft__line">
              <WhatsAppIcon />
              <span>{SITE.phoneLabel}</span>
            </a>
            <a className="ft__map" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
              Abrir no Google Maps <ArrowUpRight width={16} height={16} />
            </a>
          </div>
        </div>

        <p className="ft__giant display" aria-hidden>
          <span>Pastorelli</span> <span className="ft__giant-b">Automatic</span>
        </p>

        <div className="container ft__bottom">
          <span>© 2026 {SITE.name} · {SITE.city}</span>
          <span>Orçamentos após diagnóstico presencial · Atendimento via WhatsApp</span>
        </div>
      </div>
    </footer>
  );
}