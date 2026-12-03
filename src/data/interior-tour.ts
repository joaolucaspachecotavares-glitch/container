import type { L10n } from "@/i18n/locales";

export interface InteriorBlock {
  eyebrow: L10n;
  title: L10n;
  description: L10n;
  image: string;
  imageAlt: L10n;
  /** Lista curta de destaques do ambiente. */
  highlights: L10n[];
}

/**
 * Blocos editoriais alternados (imagem + texto) da secao "Tour visual".
 * Use fotos diferentes das da galeria. Substitua os arquivos em
 * /public/images/containers/ ou edite os caminhos abaixo.
 */
export const interiorBlocks: InteriorBlock[] = [
  {
    eyebrow: { pt: "Cozinha", es: "Cocina", en: "Kitchen" },
    title: {
      pt: "Cozinha completa, pronta para usar",
      es: "Cocina completa, lista para usar",
      en: "A fully equipped kitchen, ready to use",
    },
    description: {
      pt: "Fogão de indução com duas bocas, airfryer e todos os eletrodomésticos essenciais já instalados. Bancada em altura confortável e armários até o teto para cozinhar de verdade, mesmo em poucos metros. É só chegar e usar.",
      es: "Placa de inducción de dos quemadores, airfryer y todos los electrodomésticos esenciales ya instalados. Encimera a una altura cómoda y armarios hasta el techo para cocinar de verdad, incluso en pocos metros. Solo llegas y lo usas.",
      en: "Two-burner induction cooktop, air fryer and all the essential appliances already installed. Countertop at a comfortable height and cabinets up to the ceiling so you can really cook, even in a small space. Just arrive and start cooking.",
    },
    image: "/images/containers/tour-cozinha.webp",
    imageAlt: {
      pt: "Cozinha de studio Box Living com armários planejados, fogão de indução, pia, micro-ondas e iluminação sob a prateleira.",
      es: "Cocina de studio Box Living con armarios planificados, placa de inducción, fregadero, microondas e iluminación bajo la repisa.",
      en: "Box Living studio kitchen with built-in cabinets, induction cooktop, sink, microwave and under-shelf lighting.",
    },
    highlights: [
      {
        pt: "Fogão de indução de duas bocas e coifa",
        es: "Placa de inducción de dos quemadores y campana",
        en: "Two-burner induction cooktop and range hood",
      },
      {
        pt: "Geladeira, micro-ondas e airfryer",
        es: "Refrigerador, microondas y airfryer",
        en: "Fridge, microwave and air fryer",
      },
      {
        pt: "Talheres, pratos e utensílios inclusos",
        es: "Cubiertos, platos y utensilios incluidos",
        en: "Cutlery, plates and utensils included",
      },
      {
        pt: "Armários planejados e iluminação sobre a bancada",
        es: "Armarios planificados e iluminación sobre la encimera",
        en: "Built-in cabinets and lighting above the countertop",
      },
    ],
  },
  {
    eyebrow: { pt: "Quarto", es: "Dormitorio", en: "Bedroom" },
    title: {
      pt: "O descanso em primeiro lugar",
      es: "El descanso, en primer lugar",
      en: "Rest comes first",
    },
    description: {
      pt: "A área de dormir foi isolada do restante do ambiente com marcenaria e cortinas, criando um canto silencioso para dormir e começar bem o dia.",
      es: "La zona de dormir se separó del resto del espacio con carpintería y cortinas, creando un rincón silencioso para descansar y empezar bien el día.",
      en: "The sleeping area is separated from the rest of the space with carpentry and curtains, creating a quiet corner to sleep well and start the day right.",
    },
    image: "/images/containers/tour-quarto.webp",
    imageAlt: {
      pt: "Quarto de studio Box Living com cama de casal, TV, varanda com vista para a área verde e luz natural.",
      es: "Dormitorio de studio Box Living con cama de matrimonio, TV, terraza con vista al área verde y luz natural.",
      en: "Box Living studio bedroom with a double bed, TV, balcony overlooking the green area and natural light.",
    },
    highlights: [
      {
        pt: "Cama de casal e roupeiro amplo",
        es: "Cama de matrimonio y ropero amplio",
        en: "Double bed and spacious wardrobe",
      },
      {
        pt: "Separação visual do estar",
        es: "Separación visual de la sala",
        en: "Visual separation from the living area",
      },
      {
        pt: "Janela com boa vedação e blackout",
        es: "Ventana con buen sellado y blackout",
        en: "Window with good seal and blackout",
      },
    ],
  },
  {
    eyebrow: { pt: "Banheiro", es: "Baño", en: "Bathroom" },
    title: {
      pt: "Compacto, mas nada apertado",
      es: "Compacto, pero nada apretado",
      en: "Compact, but never cramped",
    },
    description: {
      pt: "Layout otimizado com box amplo, nichos embutidos e ventilação natural por uma janela dentro do box. Revestimentos neutros que combinam com qualquer estilo.",
      es: "Distribución optimizada con ducha amplia, nichos empotrados y ventilación natural a través de una ventana dentro de la ducha. Revestimientos neutros que combinan con cualquier estilo.",
      en: "An optimized layout with a spacious shower, recessed niches and natural ventilation through a window inside the shower area. Neutral finishes that suit any style.",
    },
    image: "/images/containers/banheiro-01.webp",
    imageAlt: {
      pt: "Banheiro de studio Box Living com bancada ampla, espelho iluminado, box de vidro e revestimento neutro.",
      es: "Baño de studio Box Living con encimera amplia, espejo iluminado, mampara de vidrio y revestimiento neutro.",
      en: "Box Living studio bathroom with a wide vanity, illuminated mirror, glass shower enclosure and neutral tiles.",
    },
    highlights: [
      {
        pt: "Box de vidro e chuveiro com aquecimento",
        es: "Mampara de vidrio y ducha con calentador",
        en: "Glass shower enclosure and heated shower",
      },
      {
        pt: "Nichos e armário sob a bancada",
        es: "Nichos y mueble bajo la encimera",
        en: "Niches and cabinet under the vanity",
      },
      {
        pt: "Ventilação natural com janela dentro do box",
        es: "Ventilación natural con ventana dentro de la ducha",
        en: "Natural ventilation with a window inside the shower",
      },
    ],
  },
];
