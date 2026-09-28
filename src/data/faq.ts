export interface FaqItem {
  question: string;
  /** Resposta em texto simples. Edite livremente. */
  answer: string;
}

/**
 * Perguntas frequentes. Quando a resposta depender de uma regra ainda nao
 * definida pelo cliente, orientamos o visitante a falar com a equipe.
 */
export const faqItems: FaqItem[] = [
  {
    question: "Os studios são entregues mobiliados?",
    answer:
      "Sim. Os studios são entregues mobiliados e equipados nos itens essenciais para morar: mobiliário de dormir, cozinha com eletrodomésticos básicos e banheiro completo. A lista exata de itens de cada unidade está descrita no card do studio e pode ser confirmada com a equipe.",
  },
  {
    question: "Como consultar valores e disponibilidade?",
    answer:
      "Os valores e a disponibilidade são informados sob consulta, porque variam conforme a unidade e o período. Fale com a gente pelo WhatsApp ou envie seus dados pelo formulário e retornamos com as opções abertas no momento.",
  },
  {
    question: "O isolamento térmico e acústico é adequado?",
    answer:
      "O projeto prevê tratamento térmico e acústico nos fechamentos dos módulos. As especificações técnicas detalhadas (materiais e espessuras) são apresentadas pela equipe durante a visita, para que você avalie de perto.",
  },
  {
    question: "Animais de estimação são permitidos?",
    answer:
      "A política para pets ainda está sendo definida. Se você mora com um animal de estimação, informe no primeiro contato para confirmarmos as condições antes de agendar a visita.",
  },
  {
    question: "O que está incluído na locação?",
    answer:
      "A locação inclui o studio mobiliado e os itens listados na unidade escolhida. Custos como contas de consumo, condomínio ou serviços adicionais são apresentados de forma transparente na proposta. Consulte a equipe para o detalhamento completo.",
  },
  {
    question: "Como agendar uma visita?",
    answer:
      "Clique em qualquer botão de WhatsApp desta página ou preencha o formulário de interesse. Combinamos um horário e mostramos o studio pessoalmente ou em uma visita guiada por vídeo.",
  },
];
