import type { L10n } from "@/i18n/locales";

export interface FaqItem {
  question: L10n;
  /** Resposta em texto simples. Edite livremente. */
  answer: L10n;
}

/**
 * Perguntas frequentes. Quando a resposta depender de uma regra ainda nao
 * definida pelo cliente, orientamos o visitante a falar com a equipe.
 */
export const faqItems: FaqItem[] = [
  {
    question: {
      pt: "Os studios são entregues mobiliados?",
      es: "¿Los studios se entregan amueblados?",
      en: "Are the studios delivered furnished?",
    },
    answer: {
      pt: "Sim. Os studios são entregues mobiliados e equipados nos itens essenciais para morar: mobiliário de dormir, cozinha com eletrodomésticos básicos e banheiro completo. A lista exata de itens de cada unidade está descrita no card do studio e pode ser confirmada com a equipe.",
      es: "Sí. Los studios se entregan amueblados y equipados con lo esencial para vivir: mobiliario para dormir, cocina con electrodomésticos básicos y baño completo. La lista exacta de artículos de cada unidad aparece en la tarjeta del studio y puedes confirmarla con nuestro equipo.",
      en: "Yes. The studios are delivered furnished and equipped with the essentials for living: bedroom furniture, a kitchen with basic appliances and a full bathroom. The exact list of items for each unit is described on the studio's card and can be confirmed with our team.",
    },
  },
  {
    question: {
      pt: "Como consultar valores e disponibilidade?",
      es: "¿Cómo consulto precios y disponibilidad?",
      en: "How do I check prices and availability?",
    },
    answer: {
      pt: "Os valores e a disponibilidade são informados sob consulta, porque variam conforme a unidade e o período. Fale com a gente pelo WhatsApp ou envie seus dados pelo formulário e retornamos com as opções abertas no momento.",
      es: "Los precios y la disponibilidad se informan bajo consulta, porque varían según la unidad y el período. Escríbenos por WhatsApp o envíanos tus datos por el formulario, y te respondemos con las opciones disponibles en este momento.",
      en: "Prices and availability are provided on request, since they vary by unit and period. Message us on WhatsApp or send your details through the form, and we'll get back to you with the options currently open.",
    },
  },
  {
    question: {
      pt: "O isolamento térmico e acústico é adequado?",
      es: "¿El aislamiento térmico y acústico es adecuado?",
      en: "Is the thermal and acoustic insulation adequate?",
    },
    answer: {
      pt: "O projeto prevê tratamento térmico e acústico nos fechamentos dos módulos. As especificações técnicas detalhadas (materiais e espessuras) são apresentadas pela equipe durante a visita, para que você avalie de perto.",
      es: "El proyecto contempla tratamiento térmico y acústico en los cerramientos de los módulos. Las especificaciones técnicas detalladas (materiales y espesores) las presenta el equipo durante la visita, para que las evalúes de cerca.",
      en: "The project includes thermal and acoustic treatment in the module enclosures. Detailed technical specifications (materials and thicknesses) are presented by our team during the visit, so you can assess them up close.",
    },
  },
  {
    question: {
      pt: "Posso morar com pets ou crianças?",
      es: "¿Puedo vivir con mascotas o niños?",
      en: "Can I live with pets or children?",
    },
    answer: {
      pt: "Não. Para manter a ordem e a tranquilidade do condomínio, não são permitidos animais de estimação nem crianças nos studios.",
      es: "No. Para mantener el orden y la tranquilidad del condominio, no se permiten mascotas ni niños en los studios.",
      en: "No. To keep the building orderly and quiet, pets and children are not allowed in the studios.",
    },
  },
  {
    question: {
      pt: "O que está incluído na locação?",
      es: "¿Qué está incluido en el alquiler?",
      en: "What is included in the rent?",
    },
    answer: {
      pt: "O aluguel inclui o studio mobiliado com os itens da unidade escolhida, além de água, luz e internet. O condomínio, de R$ 200 por mês, é cobrado à parte. Consulte a equipe para o detalhamento completo da proposta.",
      es: "El alquiler incluye el studio amueblado con los artículos de la unidad elegida, además de agua, luz e internet. El condominio, de R$ 200 al mes, se cobra por separado. Consulta con el equipo el detalle completo de la propuesta.",
      en: "The rent includes the furnished studio with the items of the chosen unit, plus water, electricity and internet. The condo fee of R$ 200 per month is charged separately. Check with our team for the full breakdown of the proposal.",
    },
  },
  {
    question: {
      pt: "Como agendar uma visita?",
      es: "¿Cómo agendo una visita?",
      en: "How do I schedule a visit?",
    },
    answer: {
      pt: "Clique em qualquer botão de WhatsApp desta página ou preencha o formulário de interesse. Combinamos um horário e mostramos o studio pessoalmente ou em uma visita guiada por vídeo.",
      es: "Haz clic en cualquier botón de WhatsApp de esta página o completa el formulario de interés. Coordinamos un horario y te mostramos el studio en persona o en una visita guiada por video.",
      en: "Click any WhatsApp button on this page or fill in the interest form. We'll set a time together and show you the studio in person or on a guided video tour.",
    },
  },
];
