import { describe, expect, it } from "vitest";
import { hasErrors, normalizeLead, honeypotTriggered, parseLeadContext, validateLead } from "./lead";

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

describe("validateLead nos idiomas do site", () => {
  it("usa portugues quando nao recebe idioma (o servidor)", () => {
    expect(validateLead({}).name).toBe("Informe seu nome.");
  });

  it("devolve as mensagens em espanhol", () => {
    expect(validateLead({}, "es")).toEqual({
      name: "Ingresa tu nombre.",
      phone: "Ingresa un celular válido con código de área.",
      consent: "Debes aceptar la política de privacidad.",
    });
  });

  it("devolve as mensagens em ingles", () => {
    expect(validateLead({}, "en")).toEqual({
      name: "Enter your name.",
      phone: "Enter a valid mobile number with area code.",
      consent: "You need to accept the privacy policy.",
    });
  });

  it("traduz e-mail mal formado e nome longo", () => {
    expect(validateLead({ ...valid, email: "maria@" }, "es").email).toBe(
      "Correo electrónico no válido.",
    );
    expect(validateLead({ ...valid, name: "x".repeat(121) }, "en").name).toBe(
      "Name is too long.",
    );
  });

  it("mantem a validacao igual nos tres idiomas", () => {
    const bad = { ...valid, phone: "123", consent: false };
    for (const locale of ["pt", "es", "en"] as const) {
      expect(Object.keys(validateLead(bad, locale)).sort()).toEqual(["consent", "phone"]);
    }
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

describe("parseLeadContext", () => {
  it("keeps a valid unit code and option", () => {
    expect(parseLeadContext({ unitCode: "205", option: "share" })).toEqual({ unitCode: "205", saleOption: "share" });
    expect(parseLeadContext({ unitCode: "104", option: "waitlist" })).toEqual({ unitCode: "104", saleOption: "waitlist" });
  });

  it("drops anything that is not a 3-digit code or a known option", () => {
    expect(parseLeadContext({ unitCode: "205'; DROP TABLE leads;--", option: "inteiro" })).toEqual({ unitCode: null, saleOption: null });
    expect(parseLeadContext({ unitCode: 205, option: ["share"] })).toEqual({ unitCode: null, saleOption: null });
    expect(parseLeadContext({ unitCode: "x".repeat(500) })).toEqual({ unitCode: null, saleOption: null });
  });

  it("is empty for a lead without a unit (general form)", () => {
    expect(parseLeadContext({})).toEqual({ unitCode: null, saleOption: null });
  });
});

describe("honeypotTriggered", () => {
  it("flags a bot that filled the hidden field", () => {
    expect(honeypotTriggered({ hp_url: "http://spam.example" })).toBe(true);
  });

  it("never drops a real lead: blank field, or a 'company' that autofill may fill", () => {
    expect(honeypotTriggered({})).toBe(false);
    expect(honeypotTriggered({ hp_url: "   " })).toBe(false);
    expect(honeypotTriggered({ company: "Minha Empresa Ltda" })).toBe(false);
  });
});
