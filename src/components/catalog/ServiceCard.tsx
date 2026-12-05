"use client";

import { useEffect, useRef, useState } from "react";

import { ArrowUpRight, WhatsAppIcon } from "@/components/ui/Icons";
import { SERVICES, type Service } from "@/data/products";
import { formatServicePrice } from "@/data/products";
import { gsap } from "@/lib/gsap";
import { isFinePointer } from "@/lib/motion";

interface Props {
  service: Service;
  hidden: boolean;
  order: number;
}

export function ServiceCard({ service, hidden, order }: Props) {
  const [vi, setVi] = useState(0);
  const media = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const first = useRef(true);
  const variant = service.variants[vi];

  /* troca de variante: a imagem sai pela esquerda e a nova entra pela direita */
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (img.current) {
      gsap.fromTo(img.current, { xPercent: 14, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.7, ease: "apple" });
    }
  }, [vi]);

  /* inclinação 3D seguindo o mouse */
  useEffect(() => {
    const el = media.current;
    if (!el || !isFinePointer()) return;
    const inner = el.querySelector<HTMLElement>(".sc__tilt");
    if (!inner) return;
    const rx = gsap.quickTo(inner, "rotationX", { duration: 0.6, ease: "power3.out" });
    const ry = gsap.quickTo(inner, "rotationY", { duration: 0.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      ry(x * 14);
      rx(-y * 10);
      el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
      el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
    };
    const leave = () => {
      rx(0);
      ry(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const onContact = () => {
    const msg = encodeURIComponent(`Olá! Quero saber mais sobre ${service.name} para meu câmbio automático`);
    window.open(`https://wa.me/5511964439678?text=${msg}`, "_blank", "noopener,noreferrer");
  };

  return (
    <article
      className={`sc sc--${service.media}${hidden ? " is-hidden" : ""}`}
      style={{ order }}
      data-flip-id={service.id}
      aria-hidden={hidden}
    >
      <div
        className="sc__media"
        ref={media}
        data-cursor="Ver"
        data-flip-media={service.id}
      >
        <div className="sc__tilt">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={img} src={variant.image} alt={`${service.name} ${variant.label}`} loading="lazy" draggable={false} />
        </div>
        <span className="sc__glare" aria-hidden />
        {service.badge && (
          <span className="sc__badges">
            <span className="sc__badge">{service.badge}</span>
          </span>
        )}
        <button
          className="sc__quick"
          onClick={(e) => {
            e.stopPropagation();
            // TODO: abrir modal de detalhes do serviço
          }}
          aria-label={`Ver detalhes de ${service.name}`}
          tabIndex={hidden ? -1 : 0}
        >
          <ArrowUpRight width={18} height={18} />
        </button>
      </div>

      <div className="sc__body">
        <p className="sc__meta">
          {service.category.charAt(0).toUpperCase() + service.category.slice(1)}
        </p>
        <h3 className="sc__name">{service.name}</h3>
        <p className="sc__quickspec">{service.quick}</p>

        {service.variants.length > 1 && (
          <div className="sc__swatches" role="radiogroup" aria-label="Opção">
            {service.variants.map((v, i) => (
              <button
                key={v.id}
                role="radio"
                aria-checked={i === vi}
                aria-label={v.label}
                title={v.label}
                className="sc__sw"
                style={{ "--sw": v.swatch } as React.CSSProperties}
                onClick={() => setVi(i)}
                tabIndex={hidden ? -1 : 0}
              />
            ))}
          </div>
        )}

        <div className="sc__foot">
          <div className="sc__price">
            <strong>{formatServicePrice(service.price)}</strong>
            <small>Orçamento após diagnóstico</small>
          </div>
          <button className="sc__add" onClick={onContact} aria-label={`Falar sobre ${service.name} no WhatsApp`} tabIndex={hidden ? -1 : 0}>
            <WhatsAppIcon width={20} height={20} />
            <span>Orçar</span>
          </button>
        </div>
      </div>
    </article>
  );
}