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
      "A estrutura chega inteira e passa por inspecao. O que estava pronto para ser descartado vira ponto de partida do projeto.",
    image: "/images/containers/processo-antes.webp",
    imageAlt: "Container de carga usado, ainda sem modificacoes, antes da transformacao.",
  },
  {
    step: "Durante",
    title: "Adaptacao modular",
    description:
      "Aberturas, reforcos, instalacoes e isolamento sao executados em etapas organizadas, com pouco desperdicio de material.",
    image: "/images/containers/processo-durante.webp",
    imageAlt: "Container em obra, com aberturas cortadas e estrutura interna em montagem.",
  },
  {
    step: "Depois",
    title: "Studio pronto para morar",
    description:
      "O modulo finalizado recebe acabamento, mobiliario e paisagismo, entregando um espaco confortavel e contemporaneo.",
    image: "/images/containers/processo-depois.webp",
    imageAlt: "Studio Box Living finalizado, com revestimento de madeira e area verde.",
  },
];
