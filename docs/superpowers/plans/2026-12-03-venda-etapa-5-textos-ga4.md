# Venda, etapa 5: textos, GA4 e aviso de cookies

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Tirar a locação de todos os textos (pt/es/en), escrever o FAQ de compra e
ligar o GA4 só depois do aceite de cookies.

**Architecture:** Os textos vivem em `src/data/*`, nos `COPY` de cada componente e em
`src/i18n/ui.ts`. Um teste de guarda varre esses arquivos atrás de palavras de
locação e de promessa de retorno. O GA4 é um componente cliente que lê o aceite
(`localStorage`), começa com Consent Mode negado e só injeta o `gtag.js` com
`NEXT_PUBLIC_GA_ID` e aceite.

**Spec:** `docs/superpowers/specs/2026-12-03-venda-design.md` (seções 2, 8, 9).

## Global Constraints

- Nada de rentabilidade, retorno, renda, ocupação ou valorização; sem diária, renda
  estimada ou comparação com aplicações. A divisão da receita da locação dos meses
  sem uso só no FAQ, factual, "conforme o contrato", marcada REVISAR (advogado).
- Sem urgência falsa. Sem cláusula jurídica inventada; termos e política marcados
  para revisão do advogado.
- Respostas do dono (2026-12-03): vende mobiliado e equipado; outros custos mensais
  além dos R$ 400 ainda não definidos (FAQ: "detalhados no contrato"); a regra sem
  pets e sem crianças vale para todos.
- Tabela ANTES → DEPOIS de todos os textos, por arquivo, mostrada ao dono **antes**
  do commit dos textos. Nada é commitado nesta etapa antes do "ok" dele.

## Review Focus

1. Nenhum texto visível (pt/es/en) fala em aluguel mensal, valor mensal, condomínio
   de R$ 200 ou "água, luz e internet inclusas".
2. O FAQ não promete renda: a locação dos meses sem uso é descrita como regra do
   contrato, sem valores.
3. Sem aceite, nenhum pedido ao Google (gtag.js não é baixado); recusar também não
   baixa; aceitar baixa uma vez só; trocar a escolha pelo rodapé funciona.
4. O aviso de cookies não empurra o conteúdo (fixo) e não cobre o botão do WhatsApp
   de forma que não dê para fechar.
5. Sem `NEXT_PUBLIC_GA_ID`, o aviso não aparece (não há cookie para pedir).

---

### Task 1: Guarda de textos + dados do studio e FAQ
- Teste `src/content/copy-guard.test.ts` (RED): varre `src/data`, `src/components`
  (menos `legal/`), `src/i18n`, `src/lib/whatsapp.ts`, `src/config/site.ts`,
  `package.json`; proíbe `alug|alquil|\brent|aluguel|inquilin|tenant|valor mensal|
  monthly|mensual|1\.500|R\$ 200|rentab|retorno|\brenda\b|valoriz|lucr`. Linha com
  `// copy-guard: <motivo>` é permitida (FAQ dos meses sem uso).
- `studios.ts`: sai `price`, `condoFee`, `RENT_*`; ficha "Na compra" e "Por mês".
- `StudioPrice`: preço inteiro, cota e taxa (de `SALE_PRICES`).
- `faq.ts`: FAQ de compra.

### Task 2: Textos das seções, rodapé, WhatsApp, localização
- Seções, `ui.ts`, `whatsapp.ts`, `Location` (endereço do condomínio com CEP),
  rodapé com espaço para registro/CRECI (escondido sem dados), `package.json`.

### Task 3: Termos e política
- Parte de locação → venda; seção de cookies e GA4; REVISAR (advogado).

### Task 4: GA4 + aviso de cookies
- `src/lib/consent.ts` (ler/gravar escolha, testado), `Analytics` cliente com Consent
  Mode, `CookieBanner` fixo, link "Preferências de cookies" no rodapé.

### Task 5: Verificação e tabela
- tsc, lint, testes, build; navegador 1440/375; revisão opus; tabela ANTES → DEPOIS.
