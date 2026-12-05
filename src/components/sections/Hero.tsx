"use client";

import { useRef, useState } from "react";

import { scrollToTarget } from "@/components/effects/SmoothScroll";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import { gsap, Observer, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { isFinePointer, prefersReducedMotion } from "@/lib/motion";

/* ────────────────────────────────────────────────────────────
   Ajustes do hero
   ──────────────────────────────────────────────────────────── */
const AUTOPLAY = 6.5; // s por slide
const GHOSTS = [0.32, 0.18, 0.09]; // opacidade do rastro de velocidade
const SPEED_LINES = 9;

interface Slide {
  id: string;
  word: string;
  eyebrow: string;
  title: [string, string];
  sub: string;
  image: string;
  w: number;
  h: number;
  glow: string;
  /** escala relativa no palco */
  fit: number;
}

const SLIDES: Slide[] = [
  {
    id: "principal",
    word: "ESPECIALISTAS",
    eyebrow: "Câmbio Automático · DSG · Transmissão",
    title: ["Seu câmbio", "em mãos especializadas"],
    sub: "Recuperação de hidráulica 100%, troca de kit vedação, módulos e upgrade DQ200. Diagnóstico preciso, sem troca desnecessária.",
    image: "/images/hero.jpg",
    w: 1920,
    h: 1080,
    glow: "rgba(232, 93, 4, 0.25)",
    fit: 1,
  },
  {
    id: "vedacao",
    word: "VEDAÇÃO",
    eyebrow: "Kit Vedação Hidráulica DQ200/DQ250",
    title: ["Vedação", "Hidráulica"],
    sub: "Troca completa do kit vedação mecatrônica com peças originais. Resolve vazamentos, trancos e falhas de pressão.",
    image: "/images/hero-vedacao.jpg",
    w: 1920,
    h: 1080,
    glow: "rgba(232, 93, 4, 0.20)",
    fit: 0.95,
  },
  {
    id: "modulos",
    word: "MÓDULOS",
    eyebrow: "TCU/ECU · Reparo e Programação",
    title: ["Módulos de", "Transmissão"],
    sub: "Diagnóstico, reparo e clonagem de módulos mecatrônicos. VW/Audi DSG, Ford PowerShift, GM, Hyundai/Kia, ZF, Aisin.",
    image: "/images/hero-modulos.jpg",
    w: 1920,
    h: 1080,
    glow: "rgba(232, 93, 4, 0.22)",
    fit: 0.95,
  },
  {
    id: "upgrade",
    word: "UPGRADE",
    eyebrow: "Upgrade Hidráulico DQ200 Reforçado",
    title: ["Upgrade", "DQ200"],
    sub: "Kit reforçado com solenoides de alta performance, corpo de válvulas usinado e vedação viton. Para quem exige durabilidade extrema.",
    image: "/images/hero-upgrade.jpg",
    w: 1920,
    h: 1080,
    glow: "rgba(232, 93, 4, 0.18)",
    fit: 0.95,
  },
];

const N = SLIDES.length;
const mod = (i: number) => ((i % N) + N) % N;
const pad = (i: number) => String(i + 1).padStart(2, "0");

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const index = useRef(0);
  const goRef = useRef<(dir: number, to?: number) => void>(() => {});

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const reduce = prefersReducedMotion();

      const bikes = q<HTMLElement>(".hero__bike");
      const words = q<HTMLElement>(".hero__word");
      const texts = q<HTMLElement>(".hero__text");
      const nexts = q<HTMLElement>(".hero__next-item");
      const lines = q<HTMLElement>(".hero__speed i");
      const bar = q<HTMLElement>(".hero__progress-fill")[0];

      const parts = (i: number) => {
        const b = bikes[i];
        return {
          bike: b,
          ride: b.querySelector<HTMLElement>(".hero__ride")!,
          ghosts: Array.from(b.querySelectorAll<HTMLElement>(".hero__ghost")),
          shadow: b.querySelector<HTMLElement>(".hero__shadow")!,
          chars: words[i].querySelectorAll<HTMLElement>(".hero__char"),
          lines: texts[i].querySelectorAll<HTMLElement>(".hero__line > span"),
          fades: texts[i].querySelectorAll<HTMLElement>(".hero__fade"),
        };
      };

      /* Estado inicial: só o slide 0 existe; os demais ficam fora do palco. */
      bikes.forEach((b, i) => gsap.set(b, { autoAlpha: i === 0 ? 1 : 0 }));
      words.forEach((w, i) => gsap.set(w, { autoAlpha: i === 0 ? 1 : 0 }));
      texts.forEach((t, i) => gsap.set(t, { autoAlpha: i === 0 ? 1 : 0 }));
      nexts.forEach((n, i) => gsap.set(n, { autoAlpha: i === 0 ? 1 : 0 }));
      gsap.set(el, { "--glow": SLIDES[0].glow });

      if (reduce) {
        goRef.current = (dir, to) => {
          const from = index.current;
          const target = to ?? mod(from + dir);
          [bikes, words, texts, nexts].forEach((group) =>
            group.forEach((g, i) => gsap.set(g, { autoAlpha: i === target ? 1 : 0, yPercent: 0 })),
          );
          index.current = target;
          setActive(target);
        };
        return;
      }

      const W = () => window.innerWidth * 1.15;

      /* ── entrada de uma bike: chega pedalando e "freia" no lugar ── */
      const rideIn = (i: number, dir: number, tl: gsap.core.Timeline, at: number) => {
        const p = parts(i);
        tl.set(p.bike, { autoAlpha: 1 }, at)
          .fromTo(p.ride, { x: -dir * W(), rotation: -dir * 1.5 }, { x: 0, rotation: 0, duration: 1.25, ease: "brake" }, at)
          .fromTo(p.ride, { scaleY: 1 }, { scaleY: 0.975, duration: 0.18, yoyo: true, repeat: 1, ease: "sine.inOut", transformOrigin: "50% 100%" }, at + 0.95)
          .fromTo(p.shadow, { autoAlpha: 0, scaleX: 0.4 }, { autoAlpha: 1, scaleX: 1, duration: 0.9, ease: "power2.out" }, at + 0.45);
        p.ghosts.forEach((g, k) => {
          tl.fromTo(
            g,
            { x: -dir * W(), autoAlpha: GHOSTS[k] },
            { x: 0, duration: 1.25, ease: "brake" },
            at + 0.05 * (k + 1),
          ).to(g, { autoAlpha: 0, duration: 0.3, ease: "power1.out" }, at + 0.75);
        });
        tl.fromTo(p.chars, { yPercent: 108 }, { yPercent: 0, duration: 1, stagger: 0.035, ease: "apple" }, at + 0.15)
          .set(words[i], { autoAlpha: 1 }, at + 0.15)
          .set(texts[i], { autoAlpha: 1 }, at + 0.2)
          .fromTo(p.lines, { yPercent: 112 }, { yPercent: 0, duration: 1, stagger: 0.08, ease: "apple" }, at + 0.3)
          .fromTo(p.fades, { autoAlpha: 0, y: 18, filter: "blur(6px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.8, stagger: 0.08 }, at + 0.45);
      };

      /* ── saída: arranca para fora deixando rastro ── */
      const rideOut = (i: number, dir: number, tl: gsap.core.Timeline) => {
        const p = parts(i);
        tl.to(p.ride, { x: dir * W(), rotation: dir * 1.2, duration: 0.8, ease: "power3.in" }, 0)
          .to(p.shadow, { autoAlpha: 0, scaleX: 0.3, duration: 0.4 }, 0);
        p.ghosts.forEach((g, k) => {
          tl.set(g, { x: 0, autoAlpha: GHOSTS[k] }, 0).to(g, { x: dir * W(), duration: 0.8, ease: "power3.in" }, 0.045 * (k + 1));
        });
        tl.to(p.chars, { yPercent: -108, duration: 0.55, stagger: 0.02, ease: "power3.in" }, 0)
          .to(p.lines, { yPercent: -112, duration: 0.5, stagger: 0.05, ease: "power3.in" }, 0)
          .to(p.fades, { autoAlpha: 0, y: -12, duration: 0.35 }, 0)
          .set([p.bike, words[i], texts[i]], { autoAlpha: 0 }, 0.9);
      };

      /* ── linhas de velocidade cruzando a tela ── */
      const streak = (dir: number, tl: gsap.core.Timeline, at: number) => {
        lines.forEach((l, k) => {
          const d = 0.55 + Math.random() * 0.4;
          const t = at + k * 0.035;
          gsap.set(l, { transformOrigin: dir > 0 ? "0% 50%" : "100% 50%" });
          tl.fromTo(
            l,
            { xPercent: dir > 0 ? -140 : 140, scaleX: 0.2 },
            { xPercent: dir > 0 ? 160 : -160, scaleX: 1, duration: d, ease: "power2.inOut" },
            t,
          )
            .fromTo(l, { autoAlpha: 0 }, { autoAlpha: 1, duration: d * 0.3, ease: "none" }, t)
            .to(l, { autoAlpha: 0, duration: d * 0.4, ease: "none" }, t + d * 0.6);
        });
      };

      let current: gsap.core.Timeline | null = null;
      let timer: gsap.core.Tween | null = null;
      let visible = true;

      const startTimer = () => {
        timer?.kill();
        timer = gsap.fromTo(
          bar,
          { scaleX: 0 },
          { scaleX: 1, duration: AUTOPLAY, ease: "none", onComplete: () => goRef.current(1) },
        );
        if (!visible || document.hidden) timer.pause();
      };

      goRef.current = (dir: number, to?: number) => {
        const from = index.current;
        const target = to ?? mod(from + dir);
        if (target === from) return;
        current?.progress(1);

        index.current = target;
        setActive(target);

        const tl = gsap.timeline();
        current = tl;
        rideOut(from, dir, tl);
        streak(dir, tl, 0.1);
        rideIn(target, dir, tl, 0.42);

        tl.to(el, { "--glow": SLIDES[target].glow, duration: 1.2, ease: "power2.inOut" }, 0.2)
          .to(nexts[from], { autoAlpha: 0, x: -20 * dir, duration: 0.35 }, 0)
          .fromTo(nexts[target], { autoAlpha: 0, x: 24 * dir }, { autoAlpha: 1, x: 0, duration: 0.7, ease: "apple" }, 0.7);

        startTimer();
      };

      /* ── entrada ──
         o slide 0 nasce já no estado "antes de chegar", para a bike
         entrar pedalando num palco vazio. */
      const ui = q<HTMLElement>(".hero__ui");
      gsap.set(ui, { autoAlpha: 0, y: 20 });
      {
        const p = parts(0);
        gsap.set([p.ride, ...p.ghosts], { x: -W() });
        gsap.set(p.chars, { yPercent: 108 });
        gsap.set(p.lines, { yPercent: 112 });
        gsap.set(p.fades, { autoAlpha: 0 });
        gsap.set(p.shadow, { autoAlpha: 0 });
      }
      {
        const tl = gsap.timeline();
        const p = parts(0);
        gsap.set([p.bike, words[0], texts[0]], { autoAlpha: 1 });
        rideIn(0, 1, tl, 0.1);
        streak(1, tl, 0);
        tl.to(ui, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07, ease: "apple" }, 0.8);
        tl.add(startTimer, 1.3);
      }

      /* ── pausa quando sai da tela ou a aba esconde ── */
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          visible = self.isActive;
          if (visible && !document.hidden) timer?.resume();
          else timer?.pause();
        },
      });
      const onVis = () => (document.hidden ? timer?.pause() : visible && timer?.resume());
      document.addEventListener("visibilitychange", onVis);

      /* ── swipe no celular / arrastar no desktop ── */
      const obs = Observer.create({
        target: q(".hero__stage-hit")[0],
        type: "touch,pointer",
        dragMinimum: 6,
        tolerance: 36,
        lockAxis: true,
        onLeft: () => goRef.current(1),
        onRight: () => goRef.current(-1),
      });

      /* ── parallax do ponteiro (só mouse): profundidade entre bike e palavra ── */
      if (isFinePointer()) {
        const bx = gsap.quickTo(q(".hero__parallax")[0], "x", { duration: 1.2, ease: "power3.out" });
        const by = gsap.quickTo(q(".hero__parallax")[0], "y", { duration: 1.2, ease: "power3.out" });
        const wx = gsap.quickTo(q(".hero__words-par")[0], "x", { duration: 1.6, ease: "power3.out" });
        const wy = gsap.quickTo(q(".hero__words-par")[0], "y", { duration: 1.6, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          bx(nx * -26);
          by(ny * -14);
          wx(nx * 40);
          wy(ny * 18);
        };
        el.addEventListener("pointermove", onMove);
      }

      /* ── saída por rolagem: a bike avança para a câmera, o resto recua ── */
      gsap
        .timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
          defaults: { ease: "none" },
        })
        .to(".hero__stage", { yPercent: 14, scale: 1.12 }, 0)
        .to(".hero__words", { yPercent: -24, scale: 0.94, autoAlpha: 0.35 }, 0)
        .to(".hero__copy", { y: -90, autoAlpha: 0 }, 0)
        .to(".hero__dock", { y: 40, autoAlpha: 0 }, 0);

      return () => {
        obs.kill();
        timer?.kill();
        document.removeEventListener("visibilitychange", onVis);
      };
    },
    { scope: root },
  );

  const slide = SLIDES[active];

  return (
    <section className="hero" id="inicio" ref={root} aria-roledescription="carrossel" aria-label="Destaques Pastorelli Automatic">
      <h1 className="sr-only">Pastorelli Automatic — Especialistas em câmbio automático, DSG, hidráulica e módulos em São Paulo</h1>
      <div className="hero__glow" aria-hidden />

      <div className="hero__words" aria-hidden>
        <div className="hero__words-par">
          {SLIDES.map((s) => (
            <div className="hero__word display" key={s.id}>
              {Array.from(s.word).map((c, i) => (
                <span className="hero__char-mask" key={i}>
                  <span className="hero__char">{c}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="hero__speed" aria-hidden>
        {Array.from({ length: SPEED_LINES }, (_, i) => (
          <i key={i} style={{ top: `${18 + i * 7.5}%`, width: `${22 + ((i * 37) % 30)}%` }} />
        ))}
      </div>

      <div className="hero__stage">
        <div className="hero__parallax">
          {SLIDES.map((s, i) => (
            <div className="hero__bike" key={s.id} aria-hidden={i !== active} style={{ "--fit": s.fit } as React.CSSProperties}>
              <span className="hero__shadow" />
              <div className="hero__ride">
                <div className="hero__float" />
              </div>
            </div>
          ))}
        </div>
        <div className="hero__stage-hit" />
      </div>

      <div className="hero__copy">
        {SLIDES.map((s, i) => (
          <div className="hero__text" key={s.id} aria-hidden={i !== active}>
            <p className="hero__eyebrow hero__fade">{s.eyebrow}</p>
            <p className="hero__title display">
              <span className="hero__line">
                <span>{s.title[0]}</span>
              </span>
              <span className="hero__line">
                <span className="display-italic">{s.title[1]}</span>
              </span>
            </p>
            <p className="hero__sub hero__fade">{s.sub}</p>
          </div>
        ))}
      </div>

      <button className="icon-btn hero__arrow hero__arrow--prev hero__ui" onClick={() => goRef.current(-1)} aria-label="Destaque anterior">
        <ArrowLeft />
      </button>
      <button className="icon-btn hero__arrow hero__arrow--next hero__ui" onClick={() => goRef.current(1)} aria-label="Próximo destaque">
        <ArrowRight />
      </button>

      <div className="hero__dock">
        <div className="hero__cta hero__ui">
          <a className="btn btn--orange" href={"/api/whatsapp?msg=Olá! Quero agendar uma avaliação do câmbio automático"} target="_blank" rel="noopener noreferrer">
            Agendar avaliação <ArrowRight width={18} height={18} />
          </a>
        </div>

        <div className="hero__pager hero__ui" role="tablist" aria-label="Escolher destaque">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={i === active}
              aria-label={s.word}
              className={`hero__dot${i === active ? " is-active" : ""}`}
              onClick={() => goRef.current(i > active ? 1 : -1, i)}
            >
              {pad(i)}
            </button>
          ))}
          <span className="hero__progress" aria-hidden>
            <span className="hero__progress-fill" />
          </span>
        </div>

        <p className="hero__hint hero__ui" aria-hidden>
          <span>Role</span>
          <i />
        </p>
      </div>
    </section>
  );
}