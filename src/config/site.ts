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

import type { L10n } from "@/i18n/locales";

/** Dominio de producao usado como fallback final. */
const PRODUCTION_DOMAIN = "https://www.boxliving.com.br";

/**
 * Resolve a URL canonica do site de forma segura (nunca retorna string vazia,
 * o que quebraria `new URL()` no build da Vercel).
 * Ordem: NEXT_PUBLIC_SITE_URL -> dominio de producao da Vercel -> URL do deploy
 * -> dominio de producao fixo.
 */
function resolveSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
  ];

  for (const raw of candidates) {
    const value = raw?.trim();
    if (!value) continue;
    const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    return withProtocol.replace(/\/$/, "");
  }

  return PRODUCTION_DOMAIN;
}

export const siteConfig = {
  name: "Box Living Studios",
  url: resolveSiteUrl(),

  description:
    "Studios mobiliados construídos a partir de containers, com design inteligente, conforto e arquitetura sustentável. Consulte disponibilidade e agende uma visita.",

  /**
   * Contato principal. O telefone e a fonte unica de verdade para todos os
   * links de WhatsApp do site.
   */
  contact: {
    // Formato internacional apenas com digitos: 55 + DDD + numero.
    whatsapp: "5548988217710", // WhatsApp corporativo Box Living
    whatsappLabel: "(48) 98821-7710", // numero formatado para exibicao
    // PREENCHER: e-mail de contato. Vazio => o site mostra so o WhatsApp.
    email: "" as string,
  },

  social: {
    instagram: "https://instagram.com/boxlivingstudios", // PREENCHER
    instagramHandle: "@boxlivingstudios", // PREENCHER
  },

  /**
   * Localizacao do empreendimento.
   * Enquanto `isConfirmed` for false, o site exibe uma chamada discreta
   * ("Localizacao estrategica - detalhes em breve") e NAO renderiza mapa.
   */
  location: {
    isConfirmed: true,
    region: {
      pt: "Florianópolis, Santa Catarina",
      es: "Florianópolis, Santa Catarina",
      en: "Florianópolis, Santa Catarina",
    },
    addressLine: "Servidão Maria Reis Silva, 49 – Florianópolis, SC",
    // URL de incorporacao do Google Maps (iframe src).
    mapEmbedUrl:
      "https://www.google.com/maps?q=Servid%C3%A3o+Maria+Reis+Silva,+49,+Florian%C3%B3polis,+SC&output=embed",
    // Foto real da regiao ou do empreendimento.
    image: "/images/location/regiao-01.webp",
    nearby: [
      // PREENCHER: pontos de interesse reais e distancias confirmadas.
      // { label: { pt: "Estacao de metro", es: "...", en: "..." }, detail: { pt: "a definir", es: "...", en: "..." } },
    ] as Array<{ label: L10n; detail: L10n }>,
  },

  /**
   * Chaves para ligar/desligar secoes cujo conteudo ainda nao foi confirmado.
   */
  features: {
    showBeforeAfter: true, // Secao "Antes e depois / processo de transformacao"
    showAmenities: true, // Secao "Comodidades"
    showTestimonials: false, // So ativar com depoimentos reais autorizados
  },

  /** Paginas legais (src/app/politica-de-privacidade e src/app/termos-de-uso). */
  privacyPolicyUrl: "/politica-de-privacidade",
  termsUrl: "/termos-de-uso",

  /**
   * Dados da empresa exibidos na politica de privacidade e nos termos de uso.
   * PREENCHER com os dados oficiais e revisar os textos com um advogado.
   */
  legal: {
    companyName: "[RAZÃO SOCIAL]", // PREENCHER
    cnpj: "[CNPJ]", // PREENCHER
    address: "[ENDEREÇO COMPLETO]", // PREENCHER
    /** Encarregado de dados (DPO), exigido pela LGPD. */
    dpoName: "[NOME DO ENCARREGADO]", // PREENCHER
    // PREENCHER: e-mail do encarregado. Vazio => a politica indica o WhatsApp.
    dpoEmail: "" as string,
    /** Foro para os termos de uso. */
    jurisdiction: "[CIDADE/UF]", // PREENCHER
    lastUpdated: "29 de setembro de 2026",
  },

  /**
   * Aviso exibido no rodape.
   */
  contentDisclaimer: {
    pt: "Imagens e informações ilustrativas, podem ser atualizadas sem aviso prévio. Consulte a equipe para dados oficiais de disponibilidade, valores e metragem.",
    es: "Imágenes e información ilustrativas, pueden actualizarse sin previo aviso. Consulta con el equipo para obtener datos oficiales de disponibilidad, precios y metraje.",
    en: "Images and information are illustrative and may be updated without prior notice. Check with our team for official availability, prices and area details.",
  },
} as const;

/**
 * Itens de navegacao: ancoras da home. O prefixo "/" faz os links funcionarem
 * tambem a partir das paginas de studio (/studios/...).
 */
export const navLinks: Array<{ href: string; label: L10n }> = [
  {
    href: "/#conceito",
    label: { pt: "O conceito", es: "El concepto", en: "Concept" },
  },
  { href: "/#studios", label: { pt: "Studios", es: "Studios", en: "Studios" } },
  { href: "/#galeria", label: { pt: "Galeria", es: "Galería", en: "Gallery" } },
  {
    href: "/#beneficios",
    label: { pt: "Benefícios", es: "Beneficios", en: "Benefits" },
  },
  {
    href: "/#localizacao",
    label: { pt: "Localização", es: "Ubicación", en: "Location" },
  },
  { href: "/#faq", label: { pt: "FAQ", es: "FAQ", en: "FAQ" } },
];
