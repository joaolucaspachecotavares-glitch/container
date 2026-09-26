export interface InteriorBlock {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Lista curta de destaques do ambiente. */
  highlights: string[];
}

/**
 * Blocos editoriais alternados (imagem + texto) da secao "Tour visual".
 * Use fotos diferentes das da galeria. Substitua os arquivos em
 * /public/images/containers/ ou edite os caminhos abaixo.
 */
export const interiorBlocks: InteriorBlock[] = [
  {
    eyebrow: "Cozinha",
    title: "Uma cozinha que da conta da rotina",
    description:
      "Bancada em altura confortavel, armarios ate o teto e espaco pensado para cozinhar de verdade, mesmo em poucos metros. Tudo ao alcance da mao.",
    image: "/images/containers/cozinha-01.png",
    imageAlt:
      "Cozinha de studio Box Living com armarios planejados, cooktop, pia, micro-ondas e iluminacao sob a prateleira.",
    highlights: [
      "Cooktop, geladeira e pontos para forno",
      "Armarios superiores e inferiores planejados",
      "Iluminacao dedicada sobre a bancada",
    ],
  },
  {
    eyebrow: "Quarto",
    title: "O descanso em primeiro lugar",
    description:
      "A area de dormir foi isolada do restante do ambiente com marcenaria e cortinas, criando um canto silencioso para dormir e comecar bem o dia.",
    image: "/images/containers/quarto-01.png",
    imageAlt:
      "Quarto de studio Box Living com cama de casal, TV, varanda com vista para a area verde e luz natural.",
    highlights: [
      "Cama de casal e roupeiro amplo",
      "Separacao visual do estar",
      "Janela com boa vedação e blackout",
    ],
  },
  {
    eyebrow: "Banheiro",
    title: "Compacto, mas nada apertado",
    description:
      "Layout otimizado com box amplo, nichos embutidos e ventilação adequada. Revestimentos neutros que combinam com qualquer estilo.",
    image: "/images/containers/banheiro-01.webp",
    imageAlt:
      "Banheiro de studio Box Living com bancada ampla, espelho iluminado, box de vidro e revestimento neutro.",
    highlights: [
      "Box de vidro e chuveiro com aquecimento",
      "Nichos e armário sob a bancada",
      "Ventilação natural ou exaustão",
    ],
  },
];
