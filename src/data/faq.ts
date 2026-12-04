import type { L10n } from "@/i18n/locales";
import { formatBRL } from "@/lib/sales/present";
import { SALE_PRICES } from "./inventory";

export interface FaqItem {
  question: L10n;
  /** Resposta em texto simples. Edite livremente. */
  answer: L10n;
}

const whole = { pt: formatBRL(SALE_PRICES.whole, "pt"), es: formatBRL(SALE_PRICES.whole, "es"), en: formatBRL(SALE_PRICES.whole, "en") };
const share = { pt: formatBRL(SALE_PRICES.share, "pt"), es: formatBRL(SALE_PRICES.share, "es"), en: formatBRL(SALE_PRICES.share, "en") };
const fee = {
  pt: formatBRL(SALE_PRICES.adminFeeMonth, "pt"),
  es: formatBRL(SALE_PRICES.adminFeeMonth, "es"),
  en: formatBRL(SALE_PRICES.adminFeeMonth, "en"),
};
const feeEach = SALE_PRICES.adminFeeMonth / SALE_PRICES.sharesTotal;
const max = SALE_PRICES.sharesTotal;

/**
 * Perguntas frequentes da compra (spec, secoes 2 e 9). So fatos confirmados pelo dono;
 * o que ainda nao esta definido aparece como "detalhado no contrato".
 */
export const faqItems: FaqItem[] = [
  {
    question: {
      pt: "O que eu compro?",
      es: "¿Qué estoy comprando?",
      en: "What exactly am I buying?",
    },
    answer: {
      pt: "Você compra o container, o Studio 20 m² mobiliado e equipado, com direito de uso. A compra não inclui fração do terreno. O documento é um contrato particular de compra e venda com cessão de uso.",
      es: "Compras el contenedor, el Studio 20 m² amueblado y equipado, con derecho de uso. La compra no incluye una fracción del terreno. El documento es un contrato privado de compraventa con cesión de uso.",
      en: "You buy the container, the furnished and equipped 20 m² Studio, with the right to use it. The purchase does not include a share of the land. The document is a private purchase and sale agreement with assignment of use.",
    },
  },
  {
    question: {
      pt: "Quanto custa e como eu pago?",
      es: "¿Cuánto cuesta y cómo pago?",
      en: "How much does it cost and how do I pay?",
    },
    answer: {
      pt: `A unidade inteira custa ${whole.pt}, em até 3x. A cota custa ${share.pt}, só à vista. As datas e as condições de pagamento ficam no contrato.`,
      es: `La unidad entera cuesta ${whole.es}, hasta en 3 pagos. La fracción cuesta ${share.es}, solo al contado. Las fechas y condiciones de pago quedan en el contrato.`,
      en: `The whole unit costs ${whole.en}, in up to 3 instalments. A share costs ${share.en}, paid in full only. Payment dates and terms are set out in the contract.`,
    },
  },
  {
    question: {
      pt: "Como funciona a compra por cota?",
      es: "¿Cómo funciona la compra por fracción?",
      en: "How does buying a share work?",
    },
    answer: {
      pt: `Cada unidade tem no máximo ${max} cotas. Quando uma cota de uma unidade é vendida ou reservada, a unidade deixa de ser vendida inteira e passa a oferecer só as cotas que restam. O mapa mostra quantas cotas estão livres em cada unidade.`,
      es: `Cada unidad tiene como máximo ${max} fracciones. Cuando se vende o se reserva una fracción de una unidad, esa unidad deja de venderse entera y ofrece solo las fracciones que quedan. El mapa muestra cuántas fracciones quedan libres en cada unidad.`,
      en: `Each unit has at most ${max} shares. Once a share in a unit is sold or reserved, the unit is no longer sold whole and only offers the shares left. The map shows how many shares are free in each unit.`,
    },
  },
  {
    question: {
      pt: "O que a taxa de administração cobre?",
      es: "¿Qué cubre la tasa de administración?",
      en: "What does the management fee cover?",
    },
    answer: {
      pt: `A taxa é de ${fee.pt} por mês por container, dividida entre os cotistas (${formatBRL(feeEach, "pt")} cada, com ${max}). Ela cobre a manutenção do container, a limpeza e a conservação das áreas comuns (jardim e churrasqueira), a gestão de hóspedes e das estadias e a segurança ou portaria. Outros custos, se houver, são detalhados no contrato.`,
      es: `La tasa es de ${fee.es} por mes por contenedor, dividida entre los copropietarios (${formatBRL(feeEach, "es")} cada uno, con ${max}). Cubre el mantenimiento del contenedor, la limpieza y conservación de las áreas comunes (jardín y parrilla), la gestión de huéspedes y de las estadías y la seguridad o portería. Otros costos, si los hay, se detallan en el contrato.`,
      en: `The fee is ${fee.en} per month per container, split between the co-owners (${formatBRL(feeEach, "en")} each, with ${max}). It covers upkeep of the container, cleaning and care of the shared areas (garden and barbecue), guest and stay management, and security or a front desk. Any other costs are set out in the contract.`,
    },
  },
  {
    question: {
      pt: "Quanto tempo por ano posso usar o studio?",
      es: "¿Cuánto tiempo al año puedo usar el monoambiente?",
      en: "How much of the year can I use the studio?",
    },
    answer: {
      pt: "Quem compra a unidade inteira usa o studio 4 meses por ano, sem limite de semanas seguidas. Cada cotista usa 1 mês por ano, com no máximo 1 semana seguida. O agendamento é combinado com a Box Living e detalhado no contrato.",
      es: "Quien compra la unidad entera la usa 4 meses al año, sin límite de semanas seguidas. Cada copropietario la usa 1 mes al año, con un máximo de 1 semana seguida. Las fechas se coordinan con Box Living y se detallan en el contrato.",
      en: "A whole-unit owner uses the studio 4 months a year, with no limit on consecutive weeks. Each co-owner uses it 1 month a year, at most 1 week in a row. Dates are arranged with Box Living and set out in the contract.",
    },
  },
  {
    // REVISAR (advogado): regra da locacao nos meses sem uso, conforme o contrato.
    question: {
      pt: "O que acontece nos meses em que eu não uso o studio?",
      es: "¿Qué pasa en los meses en que no uso el monoambiente?",
      en: "What happens in the months I don't use the studio?",
    },
    answer: {
      pt: "Nesses meses, a Box Living pode locar a unidade para hóspedes. Conforme o contrato, quem tem a unidade inteira recebe 100% do valor dessa locação; na compra por cota, o valor é dividido em 25% para cada cotista. Esse valor depende das estadias realizadas e não é garantido.", // copy-guard: meses sem uso (spec 2), revisao do advogado
      es: "En esos meses, Box Living puede alquilar la unidad a huéspedes. Según el contrato, quien tiene la unidad entera recibe el 100% de lo que se cobre por esas estadías; en la compra por fracción, se divide en 25% para cada copropietario. Ese valor depende de las estadías realizadas y no está garantizado.", // copy-guard: meses sem uso (spec 2), revisao do advogado
      en: "In those months, Box Living may rent the unit out to guests. Under the contract, a whole-unit owner receives 100% of what those stays bring in; with shares, it is split 25% to each co-owner. That amount depends on the stays that actually happen and is not guaranteed.", // copy-guard: meses sem uso (spec 2), revisao do advogado
    },
  },
  {
    question: {
      pt: "E quando as cotas de uma unidade acabam?",
      es: "¿Y cuando se acaban las fracciones de una unidad?",
      en: "And when a unit's shares run out?",
    },
    answer: {
      pt: `Com as ${max} cotas vendidas, ou com a unidade vendida inteira, ela aparece como vendida no mapa e sai da venda. Se uma unidade estiver reservada, você pode entrar na lista de espera pelo WhatsApp.`,
      es: `Con las ${max} fracciones vendidas, o con la unidad vendida entera, aparece como vendida en el mapa y deja de estar a la venta. Si una unidad está reservada, puedes entrar en la lista de espera por WhatsApp.`,
      en: `Once all ${max} shares are sold, or the unit is sold whole, it shows as sold on the map and is no longer for sale. If a unit is reserved, you can join the waiting list on WhatsApp.`,
    },
  },
  {
    question: {
      pt: "O studio é vendido mobiliado?",
      es: "¿El monoambiente se vende amueblado?",
      en: "Is the studio sold furnished?",
    },
    answer: {
      pt: "Sim. O studio é vendido mobiliado e equipado: cama de casal, roupeiro, cozinha com fogão de indução, geladeira, micro-ondas, airfryer e utensílios, banheiro completo e ar-condicionado. A lista completa está na ficha técnica do studio.",
      es: "Sí. Se vende amueblado y equipado: cama de matrimonio, ropero, cocina con placa de inducción, refrigerador, microondas, airfryer y utensilios, baño completo y aire acondicionado. La lista completa está en la ficha técnica del monoambiente.",
      en: "Yes. The studio is sold furnished and equipped: double bed, wardrobe, kitchen with an induction cooktop, fridge, microwave, air fryer and utensils, a full bathroom and air conditioning. The full list is on the studio's specification sheet.",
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
      pt: "Posso levar pets ou crianças?",
      es: "¿Puedo llevar mascotas o niños?",
      en: "Can I bring pets or children?",
    },
    answer: {
      pt: "Não. Para manter a tranquilidade do condomínio, não são permitidos animais de estimação nem crianças nos studios. A regra vale para todos, inclusive para donos e cotistas.",
      es: "No. Para mantener la tranquilidad del condominio, no se permiten mascotas ni niños en los monoambientes. La regla vale para todos, incluidos los dueños y copropietarios.",
      en: "No. To keep the condominium quiet, pets and children are not allowed in the studios. The rule applies to everyone, owners and co-owners included.",
    },
  },
  {
    question: {
      pt: "Como agendar uma visita?",
      es: "¿Cómo agendo una visita?",
      en: "How do I schedule a visit?",
    },
    answer: {
      pt: "Pelo WhatsApp, em qualquer botão desta página, ou deixando seus contatos no painel de uma unidade do mapa. Combinamos um horário e mostramos o studio pessoalmente ou numa visita guiada por vídeo.",
      es: "Por WhatsApp, desde cualquier botón de esta página, o dejando tus datos en el panel de una unidad del mapa. Coordinamos un horario y te mostramos el monoambiente en persona o en una visita guiada por video.",
      en: "On WhatsApp, from any button on this page, or by leaving your details in a unit's panel on the map. We'll set a time and show you the studio in person or on a guided video tour.",
    },
  },
];
