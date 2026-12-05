"use client";

import { useRef } from "react";

import { ArrowUpRight, ClockIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { SITE, waLink } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { DESKTOP_QUERY, MOBILE_QUERY } from "@/lib/motion";

/**
 * "Visite a Oficina": um card no meio da tela, flanqueado pelas duas palavras
 * do título. Rolando, as palavras abrem como uma cortina, o card cresce até
 * virar a tela e a foto faz o zoom contrário (a câmera entra na oficina).
 */
export function Journey() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(
        { mobile: MOBILE_QUERY, desktop: DESKTOP_QUERY, reduce: "(prefers-reduced-motion: reduce)" },
        (ctx) => {
          const { mobile, reduce } = ctx.conditions as { mobile: boolean; reduce: boolean };
          if (reduce) {
            gsap.set(".jr__card", { clipPath: "inset(0% 0% 0% 0% round 0px)" });
            gsap.set(".jr__content", { autoAlpha: 1 });
            gsap.set(".jr__word", { autoAlpha: 0 });
            return;
          }

          const start = mobile ? "inset(30% 12% 30% 12% round 22px)" : "inset(24% 33% 24% 33% round 28px)";
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.7 },
          });
          tl.to({}, { duration: 1 }, 0)
            .fromTo(".jr__card", { clipPath: start }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.55, ease: "power2.inOut" }, 0.02)
            .fromTo(".jr__img", { scale: 1.45 }, { scale: 1, duration: 0.75, ease: "power1.out" }, 0)
            .to(".jr__word--l", mobile ? { yPercent: -260, duration: 0.45 } : { xPercent: -120, duration: 0.5 }, 0.02)
            .to(".jr__word--r", mobile ? { yPercent: 260, duration: 0.45 } : { xPercent: 120, duration: 0.5 }, 0.02)
            .to(".jr__word", { autoAlpha: 0, duration: 0.15 }, 0.38)
            .fromTo(".jr__scrim", { opacity: 0.05 }, { opacity: 1, duration: 0.25 }, 0.5)
            .fromTo(".jr__content > *", { y: 70, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.2, stagger: 0.04, ease: "power2.out" }, 0.62);
        },
        el,
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="jr" ref={root} aria-label="Visite a oficina">
      <div className="jr__pin">
        <div className="jr__card">
          <picture>
            <source media="(min-aspect-ratio: 1/1)" srcSet="/images/logo.jpg" />
            <img className="jr__img" src="/images/logo.jpg" alt="Pastorelli Automatic - Especialistas em câmbio automático" decoding="async" />
          </picture>
          <div className="jr__scrim" />
        </div>

        <p className="jr__words display" aria-hidden>
          <span className="jr__word jr__word--l">Visite a</span>
          <span className="jr__word jr__word--r display-italic">oficina</span>
        </p>

        <div className="jr__content container">
          <p className="eyebrow eyebrow--light">Vila Carrão · São Paulo – SP</p>
          <h2 className="jr__title display">
            Sua transmissão <em>em boas mãos</em>
          </h2>
          <p className="jr__text">
            Diagnóstico na hora, bancada de teste HIL, ferramentas OEM e a transparência de quem só faz câmbio automático. Traga seu carro — VW/Audi DSG, Ford PowerShift, GM, Hyundai/Kia, ZF, Aisin, Mercedes.
          </p>
          <div className="jr__info">
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
              <PinIcon /> {SITE.address} · {SITE.city} <ArrowUpRight width={16} height={16} />
            </a>
            <span>
              <ClockIcon /> {SITE.hours.map((h) => `${h.days} ${h.time}`).join(" · ")}
            </span>
          </div>
          <div className="jr__actions">
            <a className="btn btn--orange" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
              Como chegar <ArrowUpRight width={18} height={18} />
            </a>
            <a className="btn btn--ghost-light" href={waLink("Olá! Quero agendar diagnóstico do câmbio automático")} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Agendar diagnóstico
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}