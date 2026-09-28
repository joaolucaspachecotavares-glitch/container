export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

/**
 * Linha visual de 3 etapas da secao "Antes e depois / processo".
 * Controlada por siteConfig.features.showBeforeAfter.
 * Sem numeros ou alegacoes ambientais inventadas.
 */
export const processSteps: ProcessStep[] = [
  {
    step: "Antes",
    title: "O container de origem",
    description:
      "A estrutura chega inteira e passa por inspeção. O que estava pronto para ser descartado vira ponto de partida do projeto.",
    image: "/images/containers/processo-antes.webp",
    imageAlt: "Container de carga usado, ainda sem modificações, antes da transformação.",
  },
  {
    step: "Durante",
    title: "Adaptação modular",
    description:
      "Aberturas, reforços, instalações e isolamento são executados em etapas organizadas, com pouco desperdício de material.",
    image: "/images/containers/processo-durante.webp",
    imageAlt: "Container em obra, com aberturas cortadas e estrutura interna em montagem.",
  },
  {
    step: "Depois",
    title: "Studio pronto para morar",
    description:
      "O módulo finalizado recebe acabamento, mobiliário e paisagismo, entregando um espaço confortável e contemporâneo.",
    image: "/images/containers/processo-depois.webp",
    imageAlt: "Studio Box Living finalizado, com revestimento de madeira e área verde.",
  },
];
