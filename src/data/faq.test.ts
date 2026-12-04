import { describe, expect, it } from "vitest";
import { LOCALES } from "@/i18n/locales";
import { formatBRL } from "@/lib/sales/present";
import { faqItems } from "./faq";
import { SALE_PRICES } from "./inventory";

const answerTo = (question: RegExp) => faqItems.find((item) => question.test(item.question.pt))?.answer.pt ?? "";

describe("FAQ de compra", () => {
  it("cobre os temas do spec: o que se compra, pagamento, cota, taxa, uso, meses sem uso, cotas esgotadas, visita", () => {
    const questions = faqItems.map((item) => item.question.pt).join(" | ");
    for (const topic of [/o que eu compro/i, /pago/i, /cota/i, /taxa/i, /usar/i, /não uso/i, /acabam/i, /visita/i]) {
      expect(questions).toMatch(topic);
    }
  });

  it("tem pergunta e resposta nos três idiomas", () => {
    for (const item of faqItems) {
      for (const locale of LOCALES) {
        expect(item.question[locale].trim(), `${item.question.pt} (${locale})`).not.toBe("");
        expect(item.answer[locale].trim(), `${item.question.pt} (${locale})`).not.toBe("");
      }
    }
  });

  it("dá os preços e a taxa do inventário", () => {
    expect(answerTo(/pago/i)).toContain(formatBRL(SALE_PRICES.whole, "pt"));
    expect(answerTo(/pago/i)).toContain(formatBRL(SALE_PRICES.share, "pt"));
    expect(answerTo(/taxa/i)).toContain(formatBRL(SALE_PRICES.adminFeeMonth, "pt"));
  });

  it("diz que não inclui fração do terreno e qual é o documento", () => {
    expect(answerTo(/o que eu compro/i)).toMatch(/não inclui fração do terreno/);
    expect(answerTo(/o que eu compro/i)).toMatch(/contrato particular de compra e venda com cessão de uso/);
  });

  it("descreve os meses sem uso como regra do contrato, sem valor garantido", () => {
    const answer = answerTo(/não uso/i);
    expect(answer).toMatch(/conforme o contrato/i);
    expect(answer).toMatch(/não é garantid/);
  });

  it("nos meses sem uso a locação é possibilidade, não fato", () => {
    const item = faqItems.find((i) => /não uso/i.test(i.question.pt))!;
    expect(item.answer.pt).toMatch(/pode locar/);
    expect(item.answer.es).toMatch(/puede alquilar/);
    expect(item.answer.en).toMatch(/may rent/);
  });

  it("deixa claro que é a unidade, não a cota, que deixa de ser vendida inteira", () => {
    expect(answerTo(/compra por cota/i)).toMatch(/a unidade deixa de ser vendida inteira/);
  });

  it("a regra sem pets e sem crianças vale para donos e cotistas", () => {
    expect(answerTo(/pets/i)).toMatch(/donos e cotistas/);
  });
});
