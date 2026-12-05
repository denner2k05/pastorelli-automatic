/** Dados institucionais da Pastorelli Automatic (oficina especializada em câmbio automático). */
export const SITE = {
  name: "Pastorelli Automatic",
  short: "Pastorelli",
  slogan: "Seu câmbio automático em mãos especializadas",
  whatsapp: "5511964439678",
  phoneLabel: "(11) 96443-9678",
  instagram: "https://www.instagram.com/pastorelliautomatic/",
  handle: "@pastorelliautomatic",
  address: "R. Dirceu, 38 - Vila Carrão",
  city: "São Paulo - SP, 03363-020",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=R.%20Dirceu%2C%2038%20-%20Vila%20Carr%C3%A3o%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2003363-020",
  hours: [
    { days: "Seg a Sex", time: "09:00–18:00" },
    { days: "Sábado", time: "Fechado" },
    { days: "Domingo", time: "Fechado" },
  ],
  followers: 345,
  posts: 0,
  rating: 4.3,
  reviews: 6,
} as const;

export const NAV = [
  { href: "#inicio", label: "Início" },
  { href: "#servicos", label: "Serviços" },
  { href: "#raio-x", label: "Raio-X" },
  { href: "#diagnostico", label: "Diagnóstico" },
  { href: "#oficina", label: "Oficina" },
  { href: "#casos", label: "Casos" },
  { href: "#contato", label: "Contato" },
] as const;

/** Link do WhatsApp com mensagem pronta. */
export function waLink(text?: string) {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const formatBRL = (value: number) => brl.format(value);
