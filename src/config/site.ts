// Ponto unico de configuracao de marca e conteudo global do site.
// Para renomear o produto, altere `name` aqui (e `site` em astro.config.mjs).

export const site = {
  name: "Supercode",
  legalName: "Supercode",
  tagline: "Controle total da sua IA. Até 85% menos custo.",
  description:
    "Gateway de IA gerenciado: controle quais modelos cada time usa, limite gastos por funcionário e economize com cache inteligente — sem trocar suas ferramentas.",
  url: "https://supercode.tn1.top",
  domain: "supercode.tn1.top",
  apiBase: "https://api.supercode.tn1.top/v1",
  email: "contato@supercode.tn1.top",
  whatsapp: "https://wa.me/5599000000000",
  demoUrl: "/contato",
  year: 2026,
};

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Produto", href: "/produto" },
  { label: "Soluções", href: "/solucoes" },
  { label: "Preços", href: "/precos" },
  { label: "Segurança", href: "/seguranca" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Produto",
    items: [
      { label: "Como funciona", href: "/produto" },
      { label: "Soluções", href: "/solucoes" },
      { label: "Preços", href: "/precos" },
      { label: "Segurança", href: "/seguranca" },
    ],
  },
  {
    title: "Empresa",
    items: [
      { label: "Agende uma demonstração", href: "/contato" },
      { label: "Fale com um especialista", href: "/contato" },
    ],
  },
];

// Metricas-ancora reutilizadas na home e em outras paginas.
export const anchorMetrics = [
  { value: "até 85%", label: "menos custo com IA" },
  { value: "200+", label: "modelos e provedores" },
  { value: "1", label: "endpoint para tudo" },
  { value: "100%", label: "dos dados sob seu controle" },
];
