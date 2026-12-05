"use client";

import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/brand/Logo";
import { Chainring } from "@/components/brand/Chainring";
import { lockScroll, scrollToTarget } from "@/components/effects/SmoothScroll";
import { CloseIcon, InstagramIcon, MenuIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { NAV, SITE, waLink } from "@/data/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  );
}

export function Header() {
  const root = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [current, setCurrent] = useState<string>(NAV[0].href);

  /* Esconde ao descer, volta ao subir; compacta depois do topo. */
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          el.classList.toggle("is-scrolled", y > 40);
          const hidden = self.direction === 1 && y > 520;
          el.classList.toggle("is-hidden", hidden);
          document.documentElement.classList.toggle("hdr-hidden", hidden);
        },
      });
      /* scroll spy: o contorno laranja acompanha a seção visível */
      NAV.forEach((n) => {
        const target = document.querySelector(n.href);
        if (!target) return;
        ScrollTrigger.create({
          trigger: target,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setCurrent(n.href),
        });
      });

      gsap.from(".hdr__bar > *, .hdr__top", {
        y: -24,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.06,
        ease: "apple",
      });
    },
    { scope: root },
  );

  /* Menu em tela cheia: painel desce como uma cortina e os links sobem. */
  useGSAP(
    () => {
      const m = menuRef.current;
      if (!m) return;
      menuTl.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.inOut" } })
        .set(m, { visibility: "visible" })
        .fromTo(m, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.9 })
        .from(".menu__link .roll", { yPercent: 120, duration: 0.9, stagger: 0.05, ease: "apple" }, 0.35)
        .from(".menu__idx", { autoAlpha: 0, x: -10, duration: 0.5, stagger: 0.05 }, 0.5)
        .from(".menu__foot > *", { autoAlpha: 0, y: 20, duration: 0.6, stagger: 0.06, ease: "apple" }, 0.6)
        .from(".menu__ring", { rotation: -90, scale: 0.6, autoAlpha: 0, duration: 1.4, ease: "apple" }, 0.2);
    },
    { scope: menuRef },
  );

  useEffect(() => {
    const tl = menuTl.current;
    if (!tl) return;
    if (menuOpen) {
      lockScroll(true);
      tl.timeScale(1).play();
    } else {
      tl.timeScale(1.6).reverse();
      lockScroll(false);
    }
  }, [menuOpen]);

  const go = (href: string) => {
    setMenuOpen(false);
    window.setTimeout(() => scrollToTarget(href), menuOpen ? 450 : 0);
  };

  return (
    <>
      <header className="hdr" ref={root}>
        <div className="hdr__top">
          <div className="hdr__top-inner">
            <a href={waLink()} target="_blank" rel="noopener noreferrer">
              <span className="hdr__top-hide">Atendimento:</span> {SITE.phoneLabel}
            </a>
            <span className="hdr__sep" aria-hidden />
            <span className="hdr__top-hide">Oficina especializada em câmbio automático — São Paulo</span>
            <span className="hdr__top-right">
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
                <PinIcon width={13} height={13} /> {SITE.city}
              </a>
              <span className="hdr__sep hdr__top-hide" aria-hidden />
              <a className="hdr__top-hide" href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                {SITE.handle}
              </a>
            </span>
          </div>
        </div>

        <div className="hdr__bar">
          <div className="hdr__left">
            <button className="hdr__menu" onClick={() => setMenuOpen(true)} aria-label="Abrir menu" aria-expanded={menuOpen}>
              <MenuIcon width={24} height={24} />
            </button>
            <a
              className="hdr__logo"
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                go("#inicio");
              }}
              aria-label="Pastorelli Automatic — início"
            >
              <Logo preload />
            </a>
          </div>

          <nav className="hdr__nav" aria-label="Principal">
            {NAV.slice(0, 5).map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={current === n.href ? "is-active" : undefined}
                aria-current={current === n.href ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  go(n.href);
                }}
              >
                <Roll>{n.label}</Roll>
              </a>
            ))}
          </nav>

          <div className="hdr__right">
            <a className="hdr__icon" href={waLink("Olá! Quero agendar diagnóstico do câmbio automático")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsAppIcon />
            </a>
            <a className="btn btn--orange hdr__cta" href={waLink("Olá! Quero agendar diagnóstico do câmbio automático")} target="_blank" rel="noopener noreferrer">
              Agendar
            </a>
          </div>
        </div>
      </header>

      <div className="menu" ref={menuRef} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!menuOpen}>
        <div className="menu__ring" aria-hidden>
          <Chainring />
        </div>
        <div className="menu__head">
          <Logo tone="dark" className="menu__logo" />
          <button className="menu__close" onClick={() => setMenuOpen(false)} aria-label="Fechar menu">
            <CloseIcon width={26} height={26} />
          </button>
        </div>
        <nav className="menu__nav" aria-label="Menu">
          {NAV.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              className="menu__link"
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                go(n.href);
              }}
            >
              <span className="menu__idx">0{i + 1}</span>
              <Roll>{n.label}</Roll>
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <a className="btn btn--wa" href={waLink("Olá! Quero agendar diagnóstico do câmbio automático")} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1}>
            <WhatsAppIcon /> {SITE.phoneLabel}
          </a>
          <p>
            {SITE.address}
            <br />
            {SITE.city}
          </p>
          <a className="menu__ig" href={SITE.instagram} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1}>
            <InstagramIcon /> {SITE.handle}
          </a>
        </div>
      </div>
    </>
  );
}