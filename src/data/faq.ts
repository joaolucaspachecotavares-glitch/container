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
    question: "Os studios sao entregues mobiliados?",
    answer:
      "Sim. Os studios sao entregues mobiliados e equipados nos itens essenciais para morar: mobiliario de dormir, cozinha com eletrodomesticos basicos e banheiro completo. A lista exata de itens de cada unidade esta descrita no card do studio e pode ser confirmada com a equipe.",
  },
  {
    question: "Como consultar valores e disponibilidade?",
    answer:
      "Os valores e a disponibilidade sao informados sob consulta, porque variam conforme a unidade e o periodo. Fale com a gente pelo WhatsApp ou envie seus dados pelo formulario e retornamos com as opcoes abertas no momento.",
  },
  {
    question: "O isolamento termico e acustico e adequado?",
    answer:
      "O projeto preve tratamento termico e acustico nos fechamentos dos modulos. As especificacoes tecnicas detalhadas (materiais e espessuras) sao apresentadas pela equipe durante a visita, para que voce avalie de perto.",
  },
  {
    question: "Animais de estimacao sao permitidos?",
    answer:
      "A politica para pets ainda esta sendo definida. Se voce mora com um animal de estimacao, informe no primeiro contato para confirmarmos as condicoes antes de agendar a visita.",
  },
  {
    question: "O que esta incluido na locacao?",
    answer:
      "A locacao inclui o studio mobiliado e os itens listados na unidade escolhida. Custos como contas de consumo, condominio ou servicos adicionais sao apresentados de forma transparente na proposta. Consulte a equipe para o detalhamento completo.",
  },
  {
    question: "Como agendar uma visita?",
    answer:
      "Clique em qualquer botao de WhatsApp desta pagina ou preencha o formulario de interesse. Combinamos um horario e mostramos o studio pessoalmente ou em uma visita guiada por video.",
  },
];
