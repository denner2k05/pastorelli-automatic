import { boltHoles, chainringPath } from "@/lib/chainring";

interface ChainringProps {
  className?: string;
  teeth?: number;
  /** "outline" desenha só o traço (para o DrawSVG); "solid" preenche. */
  variant?: "outline" | "solid";
  title?: string;
}

/** Coroa vetorial — símbolo da marca, reaproveitado em várias animações. */
export function Chainring({ className, teeth = 32, variant = "solid", title }: ChainringProps) {
  const outer = chainringPath(100, 100, 96, 86, teeth);
  const holes = boltHoles(100, 100, 52, 5);
  const solid = variant === "solid";

  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path
        className="ring-teeth"
        d={outer}
        fill={solid ? "currentColor" : "none"}
        stroke={solid ? "none" : "currentColor"}
        strokeWidth={solid ? 0 : 2}
        strokeLinejoin="round"
      />
      <circle
        className="ring-inner"
        cx="100"
        cy="100"
        r="66"
        fill={solid ? "var(--ring-hole, var(--paper))" : "none"}
        stroke={solid ? "none" : "currentColor"}
        strokeWidth="2"
      />
      {holes.map((h, i) => (
        <circle
          key={i}
          className="ring-bolt"
          cx={h.x}
          cy={h.y}
          r="5.5"
          fill={solid ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
        />
      ))}
      <circle className="ring-axle" cx="100" cy="100" r="14" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
