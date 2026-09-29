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
    question: "Posso morar com pets ou crianças?",
    answer:
      "Não. Para manter a ordem e a tranquilidade do condomínio, não são permitidos animais de estimação nem crianças nos studios.",
  },
  {
    question: "O que está incluído na locação?",
    answer:
      "O aluguel inclui o studio mobiliado com os itens da unidade escolhida, além de água, luz e internet. O condomínio, de R$ 200 por mês, é cobrado à parte. Consulte a equipe para o detalhamento completo da proposta.",
  },
  {
    question: "Como agendar uma visita?",
    answer:
      "Clique em qualquer botão de WhatsApp desta página ou preencha o formulário de interesse. Combinamos um horário e mostramos o studio pessoalmente ou em uma visita guiada por vídeo.",
  },
];
