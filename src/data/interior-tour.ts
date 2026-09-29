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
    title: "Cozinha completa, pronta para usar",
    description:
      "Fogão de indução com duas bocas, airfryer e todos os eletrodomésticos essenciais já instalados. Bancada em altura confortável e armários até o teto para cozinhar de verdade, mesmo em poucos metros. É só chegar e usar.",
    image: "/images/containers/tour-cozinha.webp",
    imageAlt:
      "Cozinha de studio Box Living com armários planejados, fogão de indução, pia, micro-ondas e iluminação sob a prateleira.",
    highlights: [
      "Fogão de indução de duas bocas e coifa",
      "Geladeira, micro-ondas e airfryer",
      "Talheres, pratos e utensílios inclusos",
      "Armários planejados e iluminação sobre a bancada",
    ],
  },
  {
    eyebrow: "Quarto",
    title: "O descanso em primeiro lugar",
    description:
      "A área de dormir foi isolada do restante do ambiente com marcenaria e cortinas, criando um canto silencioso para dormir e começar bem o dia.",
    image: "/images/containers/tour-quarto.webp",
    imageAlt:
      "Quarto de studio Box Living com cama de casal, TV, varanda com vista para a área verde e luz natural.",
    highlights: [
      "Cama de casal e roupeiro amplo",
      "Separação visual do estar",
      "Janela com boa vedação e blackout",
    ],
  },
  {
    eyebrow: "Banheiro",
    title: "Compacto, mas nada apertado",
    description:
      "Layout otimizado com box amplo, nichos embutidos e ventilação natural por uma janela dentro do box. Revestimentos neutros que combinam com qualquer estilo.",
    image: "/images/containers/banheiro-01.webp",
    imageAlt:
      "Banheiro de studio Box Living com bancada ampla, espelho iluminado, box de vidro e revestimento neutro.",
    highlights: [
      "Box de vidro e chuveiro com aquecimento",
      "Nichos e armário sob a bancada",
      "Ventilação natural com janela dentro do box",
    ],
  },
];
