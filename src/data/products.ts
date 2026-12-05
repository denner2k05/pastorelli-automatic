/**
 * Serviços da Pastorelli Automatic. Preços sob consulta — orçamento após diagnóstico.
 * `media: "cutout"` = foto de estúdio recortada (fundo transparente);
 * `media: "photo"` = foto da oficina/equipamento, ocupa o card inteiro.
 */

export type ServiceCategoryId =
  | "vedacao"
  | "modulos"
  | "upgrade"
  | "conversor"
  | "preventiva"
  | "diagnostico";

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  short: string;
  blurb: string;
  cover: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "vedacao",
    label: "Kit Vedação Hidráulica",
    short: "Vedação",
    blurb: "Troca completa do kit vedação mecatrônica DQ200/DQ250/DQ381. Peças Viton/PTFE originais. Resolve vazamentos, trancos e falhas de pressão.",
    cover: "/images/servico-vedacao.jpg",
  },
  {
    id: "modulos",
    label: "Módulos TCU/ECU",
    short: "Módulos",
    blurb: "Diagnóstico, reparo, clonagem e programação de módulos mecatrônicos. VW/Audi, Ford, GM, Hyundai/Kia, ZF, Aisin, Mercedes.",
    cover: "/images/servico-modulos.jpg",
  },
  {
    id: "upgrade",
    label: "Upgrade DQ200 Reforçado",
    short: "Upgrade",
    blurb: "Kit reforçado com solenoides alta performance, corpo de válvulas usinado, vedação Viton e discos carbono-carbono. Para uso severo.",
    cover: "/images/servico-upgrade.jpg",
  },
  {
    id: "conversor",
    label: "Conversor de Torque",
    short: "Conversor",
    blurb: "Retífica, balanceamento e troca do conversor de torque. Resolve trepidação, superaquecimento e perda de multiplicação.",
    cover: "/images/servico-conversor.jpg",
  },
  {
    id: "preventiva",
    label: "Manutenção Preventiva",
    short: "Preventiva",
    blurb: "Troca de óleo homologado (VW G 052 182 / G 055 529), filtro, adaptação de embreagens e teste dinâmico. A cada 60.000 km.",
    cover: "/images/servico-preventiva.jpg",
  },
  {
    id: "diagnostico",
    label: "Diagnóstico Completo",
    short: "Diagnóstico",
    blurb: "Leitura de códigos, teste de pressão hidráulica, adaptação de embreagens, teste dinâmico e laudo técnico. Sem troca desnecessária.",
    cover: "/images/servico-diagnostico.jpg",
  },
];

export interface ServiceVariant {
  id: string;
  label: string;
  swatch: string;
  image: string;
}

export interface ServiceSpec {
  label: string;
  value: string;
}

export interface Service {
  id: string;
  name: string;
  category: ServiceCategoryId;
  tagline: string;
  price: number; // 0 = sob consulta
  badge?: string;
  media: "cutout" | "photo";
  quick: string;
  specs: ServiceSpec[];
  variants: ServiceVariant[];
  featured?: number;
}

const VED = "/images";

export const SERVICES: Service[] = [
  {
    id: "kit-vedacao-dq200",
    name: "Kit Vedação DQ200/DQ250",
    category: "vedacao",
    tagline: "Vedação completa da mecatrônica com peças originais Viton/PTFE. Elimina vazamentos e restaura pressão.",
    price: 0,
    badge: "Mais solicitado",
    media: "cutout",
    quick: "Viton/PTFE · 2h",
    featured: 1,
    specs: [
      { label: "Aplicação", value: "DSG DQ200, DQ250, DQ381" },
      { label: "Material", value: "Viton + PTFE (originais)" },
      { label: "Tempo", value: "~2 horas" },
      { label: "Garantia", value: "12 meses" },
      { label: "Inclui", value: "Óleo + filtro + adaptação" },
    ],
    variants: [
      { id: "completo", label: "Kit Completo", swatch: "#0B1D3A", image: `${VED}/vedacao1.jpg` },
      { id: "basico", label: "Kit Básico", swatch: "#13305C", image: `${VED}/vedacao2.jpg` },
    ],
  },
  {
    id: "reparo-modulo-tcu",
    name: "Reparo Módulo TCU/ECU",
    category: "modulos",
    tagline: "Diagnóstico, reparo de placa, troca de componentes SMD, clonagem e programação. Todas as marcas.",
    price: 0,
    badge: "Especialidade",
    media: "cutout",
    quick: "Reparo · Clonagem · Flash",
    featured: 2,
    specs: [
      { label: "Marcas", value: "VW/Audi, Ford, GM, Hyundai/Kia, ZF, Aisin, Mercedes" },
      { label: "Serviços", value: "Reparo SMD, clonagem, atualização firmware" },
      { label: "Tempo", value: "24-48h (em bancada)" },
      { label: "Garantia", value: "6 meses" },
      { label: "Teste", value: "Bancada de teste HIL" },
    ],
    variants: [
      { id: "reparo", label: "Reparo Placa", swatch: "#0B1D3A", image: `${VED}/vedacao3.jpg` },
      { id: "clonagem", label: "Clonagem Completa", swatch: "#13305C", image: `${VED}/vedacao4.jpg` },
      { id: "flash", label: "Atualização Firmware", swatch: "#061120", image: `${VED}/vedacao5.jpg` },
    ],
  },
  {
    id: "upgrade-dq200",
    name: "Upgrade DQ200 Stage 2/3",
    category: "upgrade",
    tagline: "Kit reforçado para alta performance: solenoides Siemens/Vitesco, corpo usinado, discos carbono, vedação Viton.",
    price: 0,
    badge: "Performance",
    media: "photo",
    quick: "Stage 2/3 · Track ready",
    featured: 3,
    specs: [
      { label: "Estágios", value: "Stage 2 (rua) / Stage 3 (pista)" },
      { label: "Solenoides", value: "Alta resposta Siemens/Vitesco" },
      { label: "Corpo de válvulas", value: "Usinado CNC, canais otimizados" },
      { label: "Discos", value: "Carbono-carbono (K1/K2)" },
      { label: "Vedação", value: "Viton 100%" },
    ],
    variants: [
      { id: "stage2", label: "Stage 2", swatch: "#0B1D3A", image: `${VED}/vedacao6.jpg` },
      { id: "stage3", label: "Stage 3", swatch: "#13305C", image: `${VED}/vedacao1.jpg` },
    ],
  },
  {
    id: "conversor-torque",
    name: "Conversor de Torque",
    category: "conversor",
    tagline: "Retífica completa, balanceamento dinâmico, troca de rolamentos e vedação. Multiplicação restaurada.",
    price: 0,
    media: "cutout",
    quick: "Retífica · Balanceamento",
    specs: [
      { label: "Serviço", value: "Retífica + balanceamento dinâmico" },
      { label: "Rolamentos", value: "Originais SKF/FAG" },
      { label: "Vedação", value: "Viton dupla labirinto" },
      { label: "Teste", value: "Pressão e vazão em bancada" },
      { label: "Garantia", value: "12 meses" },
    ],
    variants: [
      { id: "retifica", label: "Retífica Completa", swatch: "#0B1D3A", image: `${VED}/vedacao2.jpg` },
      { id: "novo", label: "Novo (sob encomenda)", swatch: "#13305C", image: `${VED}/vedacao3.jpg` },
    ],
  },
  {
    id: "manutencao-preventiva",
    name: "Manutenção Preventiva DSG",
    category: "preventiva",
    tagline: "Troca de óleo homologado VW, filtro, limpeza do cárter, adaptação de embreagens e teste dinâmico completo.",
    price: 0,
    media: "photo",
    quick: "Óleo OEM · 60k km",
    specs: [
      { label: "Óleo", value: "VW G 052 182 A2 / G 055 529 A2" },
      { label: "Filtro", value: "Original Mahle/Mann" },
      { label: "Intervalo", value: "A cada 60.000 km ou 4 anos" },
      { label: "Adaptação", value: "Ponto de beijo K1/K2 + tempos de troca" },
      { label: "Teste", value: "Dinâmico + scanner" },
    ],
    variants: [
      { id: "basica", label: "Preventiva Básica", swatch: "#0B1D3A", image: `${VED}/vedacao4.jpg` },
      { id: "completa", label: "Preventiva Completa", swatch: "#13305C", image: `${VED}/vedacao5.jpg` },
    ],
  },
  {
    id: "diagnostico-completo",
    name: "Diagnóstico Completo DSG",
    category: "diagnostico",
    tagline: "Leitura códigos, pressão hidráulica, adaptação embreagens, teste dinâmico, laudo técnico com orçamento. Sem troca desnecessária.",
    price: 0,
    badge: "Primeiro passo",
    media: "cutout",
    quick: "Scanner · Pressão · Laudo",
    featured: 4,
    specs: [
      { label: "Scanner", value: "ODIS / VCDS / Launch X431 Pro" },
      { label: "Pressão", value: "Linha principal, K1, K2, acumuladores" },
      { label: "Adaptação", value: "Verificação ponto de beijo" },
      { label: "Dinâmico", value: "Teste em pista/rolamento" },
      { label: "Entrega", value: "Laudo PDF + orçamento detalhado" },
    ],
    variants: [
      { id: "basico", label: "Diagnóstico Básico", swatch: "#0B1D3A", image: `${VED}/vedacao6.jpg` },
      { id: "avancado", label: "Diagnóstico Avançado", swatch: "#13305C", image: `${VED}/vedacao1.jpg` },
    ],
  },
];

export const serviceById = (id: string) => SERVICES.find((s) => s.id === id);

export const countByServiceCategory = (id: ServiceCategoryId) =>
  SERVICES.filter((s) => s.category === id).length;

/** Preço sob consulta — retorna string para exibição. */
export const formatServicePrice = (price: number) =>
  price > 0 ? new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(price) : "Sob consulta";