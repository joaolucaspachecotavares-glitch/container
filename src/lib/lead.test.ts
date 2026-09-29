import { describe, expect, it } from "vitest";
import { hasErrors, normalizeLead, validateLead } from "./lead";

const valid = {
  name: "Maria Silva",
  phone: "(48) 99999-8888",
  email: "maria@exemplo.com",
  consent: true,
};

describe("validateLead", () => {
  it("aceita um lead valido", () => {
    expect(hasErrors(validateLead(valid))).toBe(false);
  });

  it("aceita e-mail vazio (campo opcional)", () => {
    expect(validateLead({ ...valid, email: "" })).toEqual({});
  });

  it("exige nome com pelo menos 2 letras", () => {
    expect(validateLead({ ...valid, name: " a " }).name).toBeDefined();
  });

  it("rejeita nome longo demais", () => {
    expect(validateLead({ ...valid, name: "x".repeat(121) }).name).toBeDefined();
  });

  it.each(["123", "4899999", "12345678901234"])("rejeita celular invalido: %s", (phone) => {
    expect(validateLead({ ...valid, phone }).phone).toBeDefined();
  });

  it.each(["48999998888", "+55 48 99999-8888", "(48) 3333-4444"])(
    "aceita celular com DDD em varios formatos: %s",
    (phone) => {
      expect(validateLead({ ...valid, phone }).phone).toBeUndefined();
    },
  );

  it("rejeita e-mail mal formado", () => {
    expect(validateLead({ ...valid, email: "maria@" }).email).toBeDefined();
  });

  it("exige consentimento", () => {
    expect(validateLead({ ...valid, consent: false }).consent).toBeDefined();
  });

  it("trata entrada vazia sem quebrar", () => {
    const errors = validateLead({});
    expect(Object.keys(errors).sort()).toEqual(["consent", "name", "phone"]);
  });
});

describe("normalizeLead", () => {
  it("remove espacos e grava e-mail vazio como null", () => {
    expect(normalizeLead({ ...valid, name: "  Maria  ", email: "  " })).toEqual({
      name: "Maria",
      phone: valid.phone,
      email: null,
      consent: true,
    });
  });
});
