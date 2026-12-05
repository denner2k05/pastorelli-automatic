/**
 * Gera o contorno de uma coroa de bicicleta (dentes trapezoidais) como path
 * SVG — o mesmo desenho do logo da Breno Bike, em vetor, para animar.
 */
export function chainringPath(
  cx: number,
  cy: number,
  rOuter: number,
  rRoot: number,
  teeth: number,
  /** fração do passo ocupada pelo topo do dente (0–1) */
  tip = 0.32,
) {
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  const p = (r: number, a: number) =>
    `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;

  for (let i = 0; i < teeth; i++) {
    const a = i * step - Math.PI / 2;
    const flank = (step * (1 - tip)) / 2;
    const a0 = a; // raiz início
    const a1 = a + flank * 0.55; // sobe o flanco
    const a2 = a1 + step * tip * 0.5; // topo
    const a3 = a + step - flank * 0.55; // desce
    pts.push(i === 0 ? `M ${p(rRoot, a0)}` : `L ${p(rRoot, a0)}`);
    pts.push(`L ${p(rOuter, a1)}`);
    pts.push(`L ${p(rOuter, a2 + step * tip * 0.5)}`);
    pts.push(`L ${p(rRoot, a3)}`);
  }
  pts.push("Z");
  return pts.join(" ");
}

/** Furos dos parafusos do spider. */
export function boltHoles(cx: number, cy: number, r: number, n: number, offset = -Math.PI / 2) {
  return Array.from({ length: n }, (_, i) => {
    const a = offset + (i * Math.PI * 2) / n;
    return { x: Math.round((cx + r * Math.cos(a)) * 100) / 100, y: Math.round((cy + r * Math.sin(a)) * 100) / 100 };
  });
}
