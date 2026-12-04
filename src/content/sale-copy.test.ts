import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const read = (file: string) => readFileSync(join(process.cwd(), file), "utf8");

describe("textos de venda sem exagero", () => {
  it("a localização não diz que o mercado (500 m) fica a poucos passos", () => {
    expect(read("src/components/sections/Location.tsx")).not.toMatch(/poucos passos|pocos pasos|few steps/);
  });

  it("o título do hero não diz que o studio é 'seu' (cota é direito de uso por 1 mês)", () => {
    expect(read("src/components/sections/Hero.tsx")).not.toMatch(/mobiliado e seu|y tuyo|of your own/);
  });
});
