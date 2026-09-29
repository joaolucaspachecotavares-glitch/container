export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  /** Foto da etapa. Se houver `video`, vira o poster (capa) do video. */
  image: string;
  imageAlt: string;
  /** Video mudo em loop (opcional), em /public/videos/. */
  video?: string;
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
    imageAlt: "Containers verdes empilhados no terreno, recém-entregues por caminhão munck, antes da transformação.",
  },
  {
    step: "Durante",
    title: "Adaptação modular",
    description:
      "Aberturas, reforços, instalações e isolamento são executados em etapas organizadas, com pouco desperdício de material.",
    image: "/images/containers/processo-durante.webp",
    imageAlt:
      "Vídeo por dentro de um container em obra: piso instalado, paredes revestidas e box de vidro ainda com fitas de proteção.",
    video: "/videos/processo-durante.mp4",
  },
  {
    step: "Depois",
    title: "Studio pronto para morar",
    description:
      "O módulo finalizado recebe acabamento, mobiliário e paisagismo, entregando um espaço confortável e contemporâneo.",
    image: "/images/containers/processo-depois.webp",
    imageAlt:
      "Studio Box Living finalizado: cama de casal, bancada de refeições, cozinha compacta, banheiro com box de vidro e varanda com vista para a área verde.",
  },
];
