export const SUPPORTED_LOCALES = ["pt", "es", "en"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

/** Initial interface language. Commercial market priority remains open. */
export const DEFAULT_LOCALE: Locale = "pt";

export const messages = {
  pt: {
    eyebrow: "Autoconhecimento",
    title: "Numerologia",
    description: "Plataforma de autoconhecimento baseada em numerologia pitagórica.",
    status: "Base técnica inicial. Nenhuma fórmula de cálculo foi aprovada ainda.",
    productsHeading: "Produtos previstos",
    integralMap: "Mapa Numerológico Integral",
    integralMapDetail: "Compra única, com relatório aprofundado.",
    cycles: "Ciclos",
    cyclesDetail: "Acompanhamento trimestral.",
    notebook: "Caderno de Integração",
    notebookDetail: "Módulo privado e permanente do usuário.",
    languages: "Português, espanhol e inglês",
    currencies: "BRL, PYG e USD",
  },
  es: {
    eyebrow: "Autoconocimiento",
    title: "Numerología",
    description: "Plataforma de autoconocimiento basada en numerología pitagórica.",
    status: "Base técnica inicial. Ninguna fórmula de cálculo fue aprobada todavía.",
    productsHeading: "Productos previstos",
    integralMap: "Mapa Numerológico Integral",
    integralMapDetail: "Compra única, con informe profundo.",
    cycles: "Ciclos",
    cyclesDetail: "Acompañamiento trimestral.",
    notebook: "Cuaderno de Integración",
    notebookDetail: "Módulo privado y permanente de la persona usuaria.",
    languages: "Portugués, español e inglés",
    currencies: "BRL, PYG y USD",
  },
  en: {
    eyebrow: "Self-knowledge",
    title: "Numerology",
    description: "A self-knowledge platform based on Pythagorean numerology.",
    status: "Initial technical foundation. No calculation formula has been approved yet.",
    productsHeading: "Planned products",
    integralMap: "Integral Numerological Map",
    integralMapDetail: "One-time purchase, with an in-depth report.",
    cycles: "Cycles",
    cyclesDetail: "Quarterly follow-up.",
    notebook: "Integration Notebook",
    notebookDetail: "A private, permanent module for the user.",
    languages: "Portuguese, Spanish, and English",
    currencies: "BRL, PYG, and USD",
  },
} as const;

export function getMessages(locale: Locale) {
  return messages[locale];
}
