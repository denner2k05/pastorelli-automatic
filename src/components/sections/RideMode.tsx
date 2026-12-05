"use client";

import { useRef } from "react";

import { BoltIcon, GaugeIcon } from "@/components/ui/Icons";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { clamp, prefersReducedMotion, progressWindow } from "@/lib/motion";

const MAX_SPEED = 100; // km/h — velocidade máxima do diagnóstico
const DIAG_STEPS = 6;

const PHASES = [
  { k: "01", title: "Leitura de Códigos", text: "Scanner OEM lê falhas ativas e históricas do TCU." },
  { k: "02", title: "Teste de Pressão", text: "Verificação de pressão de linha, embreagens e acumuladores." },
  { k: "03", title: "Análise Hidráulica", text: "Corpo de válvulas, solenoides e kit vedação sob pressão." },
  { k: "04", title: "Teste Dinâmico", text: "Adaptação de embreagens, ponto de beijo e tempos de troca." },
  { k: "05", title: "Verificação Módulo", text: "TCU/ECU: comunicação, firmware, clonagem se necessário." },
  { k: "06", title: "Laudo Técnico", text: "Relatório completo com orçamento — sem troca desnecessária." },
];

/* Arco do manômetro: 240°, raio 120, centro (150,150). */
const R = 120;
const ARC_DEG = 240;
const ARC_LEN = (Math.PI * 2 * R * ARC_DEG) / 360;
function arc() {
  const start = (150 * Math.PI) / 180;
  const end = start + (ARC_DEG * Math.PI) / 180;
  const p = (a: number) => `${(150 + R * Math.cos(a)).toFixed(2)} ${(150 + R * Math.sin(a)).toFixed(2)}`;
  return `M ${p(start)} A ${R} ${R} 0 1 1 ${p(end)}`;
}
const r2 = (n: number) => Math.round(n * 100) / 100;
const TICKS = Array.from({ length: 9 }, (_, i) => {
  const a = ((150 + (i * ARC_DEG) / 8) * Math.PI) / 180;
  return {
    x1: r2(150 + (R - 22) * Math.cos(a)),
    y1: r2(150 + (R - 22) * Math.sin(a)),
    x2: r2(150 + (R - 13) * Math.cos(a)),
    y2: r2(150 + (R - 13) * Math.sin(a)),
    label: Math.round((i * MAX_SPEED) / 8),
    lx: r2(150 + (R + 24) * Math.cos(a)),
    ly: r2(150 + (R + 24) * Math.sin(a)),
  };
});

/** Velocidade sobe linear com o scroll (0 → MAX_SPEED), sincronizada com diagnóstico. */
function pressureAt(p: number) {
  return MAX_SPEED * clamp(p, 0, 1);
}

/** Progresso do diagnóstico (0-100%) */
const SAMPLES = 240;
const PROG: number[] = (() => {
  const out = [0];
  let acc = 0;
  for (let i = 1; i <= SAMPLES; i++) {
    acc += 1 / SAMPLES;
    out.push(acc);
  }
  return out;
})();
const progAt = (p: number) => {
  const f = clamp(p, 0, 1) * SAMPLES;
  const i = Math.floor(f);
  const t = f - i;
  return PROG[i] + ((PROG[Math.min(i + 1, SAMPLES)] ?? 1) - PROG[i]) * t;
};

/**
 * "Diagnóstico Mode": a seção fica presa na tela e a rolagem avança o diagnóstico.
 * O manômetro mostra pressão hidráulica, o contador mostra % do diagnóstico,
 * a saúde do câmbio desce, e o fluxo de óleo anima na velocidade do progresso.
 */
export function RideMode() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const reduce = prefersReducedMotion();

      const pressureEl = q(".ride__speed-val")[0];
      const progEl = q(".ride__km-val")[0];
      const healthEl = q(".ride__bat-val")[0];
      const gauge = q<SVGPathElement>(".ride__gauge-fill")[0];
      const segs = q<HTMLElement>(".ride__seg");
      const flow = q(".ride__road-lines")[0];
      const blur = q(".ride__streaks")[0];
      const photo = q(".ride__photo")[0];
      const phases = q<HTMLElement>(".ride__phase");
      const steps = q<HTMLElement>(".ride__step");
      const cutaway = q(".ride__bike-inner")[0];

      gsap.set(gauge, { strokeDasharray: ARC_LEN, strokeDashoffset: ARC_LEN });
      phases.forEach((ph, i) => gsap.set(ph, { autoAlpha: i === 0 ? 1 : 0, yPercent: i === 0 ? 0 : 40 }));

      let phase = 0;

      const showPhase = (n: number) => {
        if (n === phase) return;
        const dir = n > phase ? 1 : -1;
        gsap.to(phases[phase], { autoAlpha: 0, yPercent: -40 * dir, duration: 0.45, ease: "power3.in", overwrite: true });
        gsap.fromTo(phases[n], { autoAlpha: 0, yPercent: 40 * dir }, { autoAlpha: 1, yPercent: 0, duration: 0.7, delay: 0.15, ease: "apple", overwrite: true });
        steps.forEach((s, i) => s.classList.toggle("is-on", i <= n));
        phase = n;
      };

      const render = (p: number) => {
        const pr = pressureAt(p);
        const prog = progAt(p) * 100;
        const health = prog; // saúde sobe junto com diagnóstico (0 → 100)

        pressureEl.textContent = pr.toFixed(1).replace(".", ",");
        progEl.textContent = prog.toFixed(1).replace(".", ",");
        healthEl.textContent = String(Math.round(health));
        gsap.set(gauge, { strokeDashoffset: ARC_LEN * (1 - pr / MAX_SPEED) });
        const lit = Math.ceil((health / 100) * segs.length);
        segs.forEach((s, i) => s.classList.toggle("is-on", i < lit));
        el.classList.toggle("is-low", health < 50);
        gsap.set(flow, { x: -(progAt(p) * 9000) % 240 });
        gsap.set(blur, { autoAlpha: pr / MAX_SPEED, scaleX: 0.6 + (pr / MAX_SPEED) * 0.6 });
        gsap.set(photo, { autoAlpha: 0.12 + (pr / MAX_SPEED) * 0.3, scale: 1.15 - (pr / MAX_SPEED) * 0.1 });
        showPhase(Math.min(PHASES.length - 1, Math.floor(p * PHASES.length * 0.999)));
      };

      if (reduce) {
        render(0.5);
        return;
      }

      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => render(self.progress),
        onRefresh: (self) => render(self.progress),
      });

      /* vibração sutil proporcional à velocidade */
      const shake = () => {
        const a = pressureEl ? parseFloat(pressureEl.textContent?.replace(",", ".") || "0") / MAX_SPEED : 0;
        if (a < 0.02) return;
        gsap.set(cutaway, { y: (Math.random() - 0.5) * 1.5 * a, rotation: (Math.random() - 0.5) * 0.15 * a });
      };
      gsap.ticker.add(shake);

      gsap.from(".ride__head > *", {
        y: 40,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 1,
        ease: "apple",
        scrollTrigger: { trigger: el, start: "top 70%" },
      });

      return () => gsap.ticker.remove(shake);
    },
    { scope: root },
  );

  return (
    <section className="ride" ref={root} id="diagnostico" aria-label="Modo diagnóstico">
      <div className="ride__pin grain">
        <div className="ride__photo" style={{ backgroundImage: "url(/images/hero-diagnostico.jpg)" }} aria-hidden />
        <div className="ride__grid" aria-hidden />

        <header className="ride__head">
          <p className="eyebrow eyebrow--light">Diagnóstico Mode · Câmbio Automático</p>
          <h2 className="section-title">
            Inicie o <em>diagnóstico.</em>
          </h2>
        </header>

        <div className="ride__hud">
          <div className="ride__gauge">
            <svg viewBox="0 0 300 300" aria-hidden>
              <path d={arc()} className="ride__gauge-track" />
              <path d={arc()} className="ride__gauge-fill" />
              {TICKS.map((t, i) => (
                <g key={i}>
                  <line x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} className="ride__tick" />
                  <text x={t.lx} y={t.ly} className="ride__tick-label">
                    {t.label}
                  </text>
                </g>
              ))}
            </svg>
            <div className="ride__speed">
              <span className="ride__speed-val">0,0</span>
              <span className="ride__unit">km/h</span>
            </div>
          </div>

          <div className="ride__panel">
            <div className="ride__bat">
              <div className="ride__bat-head">
                <GaugeIcon width={16} height={16} />
                <span>
                  <b className="ride__bat-val">100</b>%
                </span>
              </div>
              <div className="ride__bat-cells">
                {Array.from({ length: 10 }, (_, i) => (
                  <span className="ride__seg is-on" key={i} />
                ))}
              </div>
            </div>
            <div className="ride__km">
              <span className="ride__label">Diagnóstico</span>
              <span>
                <b className="ride__km-val">0,0</b>%
              </span>
            </div>
          </div>
        </div>

        <div className="ride__bike">
          <div className="ride__streaks" aria-hidden>
            {Array.from({ length: 7 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="ride__bike-inner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/scanner.jpg" alt="Carro azul Pastorelli Automatic — diagnóstico de câmbio" width={1920} height={1080} loading="lazy" />
          </div>
        </div>

        <div className="ride__road" aria-hidden>
          <div className="ride__road-lines" />
        </div>

        <div className="ride__captions">
          <div className="ride__phases">
            {PHASES.map((p) => (
              <div className="ride__phase" key={p.k}>
                <span className="ride__phase-k">{p.k}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="ride__steps" aria-hidden>
            {PHASES.map((p, i) => (
              <span className={`ride__step${i === 0 ? " is-on" : ""}`} key={p.k} />
            ))}
          </div>
          <p className="ride__note">*Diagnóstico completo em até 2h. Pressão de referência DQ200: 8-12 bar linha principal.</p>
        </div>
      </div>
    </section>
  );
}