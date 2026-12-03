import type { L10n } from "@/i18n/locales";

export interface ProcessStep {
  step: L10n;
  title: L10n;
  description: L10n;
  /** Foto da etapa. Se houver `video`, vira o poster (capa) do video. */
  image: string;
  imageAlt: L10n;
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
    step: { pt: "Antes", es: "Antes", en: "Before" },
    title: {
      pt: "O container de origem",
      es: "El contenedor de origen",
      en: "The original container",
    },
    description: {
      pt: "A estrutura chega inteira e passa por inspeção. O que estava pronto para ser descartado vira ponto de partida do projeto.",
      es: "La estructura llega completa y pasa por inspección. Lo que estaba listo para ser descartado se convierte en el punto de partida del proyecto.",
      en: "The structure arrives intact and goes through inspection. What was destined for disposal becomes the starting point of the project.",
    },
    image: "/images/containers/processo-antes.webp",
    imageAlt: {
      pt: "Containers verdes empilhados no terreno, recém-entregues por caminhão munck, antes da transformação.",
      es: "Contenedores verdes apilados en el terreno, recién entregados por camión grúa, antes de la transformación.",
      en: "Green containers stacked on the site, just delivered by crane truck, before the transformation.",
    },
  },
  {
    step: { pt: "Durante", es: "Durante", en: "During" },
    title: {
      pt: "Adaptação modular",
      es: "Adaptación modular",
      en: "Modular adaptation",
    },
    description: {
      pt: "Aberturas, reforços, instalações e isolamento são executados em etapas organizadas, com pouco desperdício de material.",
      es: "Aberturas, refuerzos, instalaciones y aislamiento se ejecutan en etapas organizadas, con poco desperdicio de material.",
      en: "Openings, reinforcements, installations and insulation are carried out in organized stages, with little material waste.",
    },
    image: "/images/containers/processo-durante.webp",
    imageAlt: {
      pt: "Vídeo por dentro de um container em obra: piso instalado, paredes revestidas e box de vidro ainda com fitas de proteção.",
      es: "Video desde el interior de un contenedor en obra: piso instalado, paredes revestidas y mampara de vidrio todavía con cintas de protección.",
      en: "Video from inside a container under construction: floor installed, walls finished and glass shower enclosure still wrapped in protective tape.",
    },
    video: "/videos/processo-durante.mp4",
  },
  {
    step: { pt: "Depois", es: "Después", en: "After" },
    title: {
      pt: "Studio pronto para morar",
      es: "Studio listo para vivir",
      en: "Studio ready to live in",
    },
    description: {
      pt: "O módulo finalizado recebe acabamento, mobiliário e paisagismo, entregando um espaço confortável e contemporâneo.",
      es: "El módulo terminado recibe acabados, mobiliario y paisajismo, y se entrega como un espacio cómodo y contemporáneo.",
      en: "The finished module receives finishes, furniture and landscaping, delivering a comfortable, contemporary space.",
    },
    image: "/images/containers/processo-depois.webp",
    imageAlt: {
      pt: "Studio Box Living finalizado: cama de casal, bancada de refeições, cozinha compacta, banheiro com box de vidro e varanda com vista para a área verde.",
      es: "Studio Box Living terminado: cama de matrimonio, barra para comer, cocina compacta, baño con mampara de vidrio y terraza con vista al área verde.",
      en: "Finished Box Living studio: double bed, dining counter, compact kitchen, bathroom with glass shower enclosure and balcony overlooking the green area.",
    },
  },
];
