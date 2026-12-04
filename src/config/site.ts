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
import type { Registration } from "@/lib/registration";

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

  /**
   * Contato principal. O telefone e a fonte unica de verdade para todos os
   * links de WhatsApp do site.
   */
  contact: {
    // Formato internacional apenas com digitos: 55 + DDD + numero.
    whatsapp: "5548988217710", // WhatsApp corporativo Box Living
    whatsappLabel: "(48) 98821-7710", // numero formatado para exibicao
    email: "boxliving@gmail.com" as string,
  },

  social: {
    instagram: "https://www.instagram.com/boxlivingstudio/",
    instagramHandle: "@boxlivingstudio",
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
    addressLine: "Servidão Maria Reis Silva, 49 – Ingleses, Florianópolis/SC, CEP 88058-091",
    // URL de incorporacao do Google Maps (iframe src).
    mapEmbedUrl:
      "https://www.google.com/maps?q=Servid%C3%A3o+Maria+Reis+Silva,+49,+Ingleses,+Florian%C3%B3polis,+SC,+88058-091&output=embed",
    // Foto real da regiao ou do empreendimento.
    image: "/images/location/regiao-01.webp",
    nearby: [
      {
        label: { pt: "Ponto de ônibus", es: "Parada de autobús", en: "Bus stop" },
        detail: { pt: "100 m", es: "100 m", en: "100 m away" },
      },
      {
        label: { pt: "Praia dos Ingleses", es: "Playa dos Ingleses", en: "Praia dos Ingleses beach" },
        detail: { pt: "700 m", es: "700 m", en: "700 m away" },
      },
      {
        label: {
          pt: "Brasil Atacadista (mercado)",
          es: "Brasil Atacadista (supermercado)",
          en: "Brasil Atacadista (supermarket)",
        },
        detail: { pt: "500 m", es: "500 m", en: "500 m away" },
      },
      {
        label: { pt: "Farmácia Preço Bom", es: "Farmacia Preço Bom", en: "Preço Bom pharmacy" },
        detail: { pt: "100 m", es: "100 m", en: "100 m away" },
      },
      {
        label: { pt: "Boliche", es: "Bolera", en: "Bowling alley" },
        detail: { pt: "200 m", es: "200 m", en: "200 m away" },
      },
      {
        label: { pt: "Parque aquático", es: "Parque acuático", en: "Water park" },
        detail: { pt: "500 m", es: "500 m", en: "500 m away" },
      },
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

  /** Endereco do condominio, usado nos dados estruturados (schema.org). */
  condo: {
    street: "Servidão Maria Reis Silva, 49",
    neighborhood: "Ingleses",
    city: "Florianópolis",
    region: "SC",
    postalCode: "88058-091",
    country: "BR",
  },

  /** Paginas legais (src/app/[locale]/politica-de-privacidade e .../termos-de-uso). */
  privacyPolicyUrl: "/politica-de-privacidade",
  termsUrl: "/termos-de-uso",

  /**
   * Dados da empresa exibidos na politica de privacidade e nos termos de uso.
   * PREENCHER com os dados oficiais e revisar os textos com um advogado.
   */
  legal: {
    companyName: "Place Holding", // Confirmar a razão social completa (ex.: com "Ltda"). Box Living é a marca.
    cnpj: "23.331.623/0001-42",
    address:
      "Rua Intendente João Nunes Vieira, 126, sala 02, CEP 88058-001, Florianópolis/SC",
    /** Encarregado de dados (DPO), exigido pela LGPD. */
    dpoName: "Viviane Ramos Pacheco Tavares",
    dpoEmail: "boxliving@gmail.com" as string,
    /**
     * Registro do empreendimento e CRECI, exibidos no rodape quando preenchidos.
     * PREENCHER depois de falar com o advogado (vazio = nao aparece no site).
     */
    registration: { incorporation: "", creci: "" } as Registration,
    /** Foro para os termos de uso. */
    jurisdiction: "Florianópolis/SC",
    lastUpdated: "3 de dezembro de 2026",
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
