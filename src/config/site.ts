/**
 * ============================================================================
 *  CONFIGURACAO CENTRAL DA BOX LIVING STUDIOS
 * ============================================================================
 *  Este e o unico arquivo que a equipe comercial precisa editar para atualizar
 *  contatos, redes sociais, localizacao e para ligar/desligar secoes opcionais.
 *
 *  Campos marcados com  // PREENCHER  ainda dependem de dados do cliente.
 * ============================================================================
 */

export const siteConfig = {
  name: "Box Living Studios",
  shortName: "Box Living",
  domain: "boxlivingstudios.com.br", // PREENCHER: dominio final
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://boxlivingstudios.com.br",

  description:
    "Studios mobiliados construidos a partir de containers, com design inteligente, conforto e arquitetura sustentavel. Consulte disponibilidade e agende uma visita.",

  /**
   * Contato principal. O telefone e a fonte unica de verdade para todos os
   * links de WhatsApp do site.
   */
  contact: {
    // Formato internacional apenas com digitos: 55 + DDD + numero.
    whatsapp: "5599999999999", // PREENCHER: numero real de WhatsApp
    whatsappLabel: "(00) 00000-0000", // PREENCHER: numero formatado para exibicao
    email: "contato@boxlivingstudios.com.br", // PREENCHER: e-mail real
  },

  social: {
    instagram: "https://instagram.com/boxlivingstudios", // PREENCHER
    instagramHandle: "@boxlivingstudios", // PREENCHER
    // Deixe como string vazia para ocultar o link no rodape.
    facebook: "",
  },

  /**
   * Localizacao do empreendimento.
   * Enquanto `isConfirmed` for false, o site exibe uma chamada discreta
   * ("Localizacao estrategica - detalhes em breve") e NAO renderiza mapa.
   */
  location: {
    isConfirmed: false,
    region: "Regiao a confirmar", // PREENCHER: bairro / cidade / UF
    addressLine: "", // PREENCHER: endereco completo quando disponivel
    // Cole aqui a URL de incorporacao do Google Maps (iframe src) apos definir o endereco.
    mapEmbedUrl: "",
    // Foto real da regiao ou do empreendimento.
    image: "/images/location/regiao-01.webp",
    nearby: [
      // PREENCHER: pontos de interesse reais e distancias confirmadas.
      // { label: "Estacao de metro", detail: "a definir" },
    ] as Array<{ label: string; detail: string }>,
  },

  /**
   * Chaves para ligar/desligar secoes cujo conteudo ainda nao foi confirmado.
   */
  features: {
    showBeforeAfter: true, // Secao "Antes e depois / processo de transformacao"
    showAmenities: true, // Secao "Comodidades" (conteudo demonstrativo - revisar)
    showTestimonials: false, // So ativar com depoimentos reais autorizados
  },

  /**
   * Politica de privacidade. Aponte para a pagina/arquivo real quando existir.
   */
  privacyPolicyUrl: "#politica-de-privacidade", // PREENCHER

  /**
   * Aviso exibido no rodape.
   */
  contentDisclaimer:
    "Imagens e informacoes ilustrativas, podem ser atualizadas sem aviso previo. Consulte a equipe para dados oficiais de disponibilidade, valores e metragem.",
} as const;

export type SiteConfig = typeof siteConfig;

/** Itens de navegacao (ancoras da pagina unica). */
export const navLinks = [
  { label: "O conceito", href: "#conceito" },
  { label: "Studios", href: "#studios" },
  { label: "Galeria", href: "#galeria" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Localizacao", href: "#localizacao" },
  { label: "FAQ", href: "#faq" },
] as const;
