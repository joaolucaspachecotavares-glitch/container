import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Guarda dos textos de venda (spec, seções 2 e 9). O site vende as unidades: nenhum
 * texto fala em aluguel mensal, e nada promete retorno, renda ou valorização.
 *
 * A única menção permitida à locação é a regra dos meses sem uso, no FAQ, marcada na
 * própria linha com `// copy-guard: <motivo>`.
 */

const ROOT = join(__dirname, "..", "..");

const SCANNED = [
  "src/data",
  "src/components",
  "src/i18n",
  "src/config",
  "src/lib/whatsapp.ts",
  "src/lib/seo.ts",
  "src/lib/sales",
  "src/app",
  "package.json",
];

/** Os textos jurídicos têm teste próprio: falam da locação só para dizer que ela não é o objeto do site. */
const SKIPPED = ["src/components/legal/"];

const RENTAL =
  /alug|alquil|\bloca\b|\blocar\b|locat[aá]ri|\brent(s|ed|al)?\b|inquilin|tenant|valor mensal|valor mensual|monthly rent|R\$ ?1[.,]500|R\$ ?200\b|condom[ií]nio de R\$|internet inclu|luz e internet/i;
const PROMISE = /rentab|retorno|\brenda\b|valoriz|lucr|profit|ganancia|\byield|income|ingreso|investimento seguro/i;

function files(path: string): string[] {
  const abs = join(ROOT, path);
  if (statSync(abs).isFile()) return [abs];
  return readdirSync(abs).flatMap((name) => files(join(path, name)));
}

function offending(pattern: RegExp): string[] {
  const hits: string[] = [];
  for (const file of SCANNED.flatMap(files)) {
    const rel = relative(ROOT, file).replace(/\\/g, "/");
    if (!/\.(ts|tsx|json)$/.test(rel) || /\.test\.tsx?$/.test(rel) || SKIPPED.some((s) => rel.startsWith(s))) continue;
    readFileSync(file, "utf8")
      .split("\n")
      .forEach((line, i) => {
        if (pattern.test(line) && !line.includes("copy-guard:")) hits.push(`${rel}:${i + 1}: ${line.trim().slice(0, 120)}`);
      });
  }
  return hits;
}

describe("textos de venda", () => {
  it("não falam mais em aluguel, valor mensal, condomínio de R$ 200 nem contas inclusas", () => {
    expect(offending(RENTAL)).toEqual([]);
  });

  it("não prometem retorno, renda ou valorização", () => {
    expect(offending(PROMISE)).toEqual([]);
  });
});
