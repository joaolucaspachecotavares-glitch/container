# Venda, etapa 1: dados de venda e tela do /admin (plano de execução)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** guardar no Postgres o estado de venda de cada unidade (inteira, cotas, reservas), com uma regra de venda única e testada, uma tela no /admin para mudar esse estado e uma leitura com fallback que a etapa 2 (mapa) vai usar.

**Architecture:** uma função pura (`unitOffer`) decide tudo sobre uma unidade a partir do seu estado. O banco guarda condomínio → blocos → unidades, com as regras repetidas em CHECKs. O site lê por `getInventory()` (cache com tag `inventory`, fallback estático); o /admin grava por Server Action, que revalida a tag. Em prévia da Vercel tudo é só leitura.

**Tech Stack:** Next.js 15 (App Router, Server Actions, `unstable_cache`/`revalidateTag`), TypeScript, `postgres` 3.4, Vitest, Postgres 16 em Docker para testes locais.

**Spec:** `docs/superpowers/specs/2026-12-03-venda-design.md` (seções 2, 3 e 4).

## Global Constraints

- Preços: inteiro `120000`, cota `40000`, cotas por unidade `4`, taxa de administração `400` por mês por container (dividida entre os cotistas).
- Estados: `available` (nada vendido nem reservado), `partial` (alguma cota ocupada e ainda há cota livre), `reserved` (inteira reservada, ou nenhuma cota livre e ao menos uma reservada), `sold` (inteira vendida, ou todas as cotas vendidas).
- Cota vendida ou reservada bloqueia a compra inteira. Inteira vendida ou reservada exclui cotas.
- As 16 unidades começam livres: 101–104 e 201–204 no bloco da frente, 105–108 e 205–208 no bloco lateral.
- Prévia da Vercel (`VERCEL_ENV === "preview"`): não roda migration, o /admin não grava, `/api/lead` não grava.
- Testes locais nunca usam o Neon: o servidor de desenvolvimento roda com `POSTGRES_URL` apontando para o Postgres do Docker.
- Migrations: nunca editar as já publicadas (`001`, `002`); toda instrução é idempotente.
- Nada de texto de locação novo. Textos do /admin em português.

## Review Focus

1. Duas pessoas salvando a mesma unidade no /admin ao mesmo tempo: a última gravação vence, mas o histórico guarda as duas, e os CHECKs do banco impedem um estado impossível mesmo se a validação do formulário falhar. Teste: gravar um estado inválido direto no banco é recusado (Task 3).
2. Banco fora do ar ou tabelas ainda inexistentes (prévia antes do merge): o site mostra as 16 unidades livres, sem erro na página. Teste: `getInventory` com leitura que lança erro devolve o inventário estático (Task 4).
3. Formulário do /admin enviado de outro site (o navegador manda o Basic Auth sozinho): a gravação é recusada. Teste: `isSameOrigin` recusa origem diferente, origem ausente e `null` (Task 5).
4. Valores fora da faixa no formulário (`-1`, `5`, texto, cotas + inteira ao mesmo tempo): a tela mostra o erro e não grava. Teste: `parseSaleForm` + `validateSaleState` (Tasks 1 e 5).
5. Prévia da Vercel: abrir o /admin e salvar não muda nada no banco de produção. Teste: `isReadOnlyDeployment` e a Server Action recusando em modo leitura (Task 5).

---

### Task 1: Regra de venda (`unitOffer`)

**Files:**
- Create: `src/lib/sales/offer.ts`
- Test: `src/lib/sales/offer.test.ts`

**Interfaces:**
- Produces:
  - `interface SaleState { soldWhole: boolean; reservedWhole: boolean; sharesSold: number; sharesReserved: number; sharesTotal: number }`
  - `type OfferStatus = "available" | "partial" | "reserved" | "sold"`
  - `type ShareSlot = "sold" | "reserved" | "free"`
  - `interface Offer { status: OfferStatus; canBuyWhole: boolean; canBuyShare: boolean; waitlist: boolean; sharesFree: number; slots: ShareSlot[] }`
  - `function unitOffer(state: SaleState): Offer`
  - `function validateSaleState(state: SaleState): string[]` (mensagens em português; vazio = válido)
  - `function adminFeePerOwner(feeMonth: number, owners: number): number`
  - `const FREE_STATE: (sharesTotal?: number) => SaleState`

- [ ] **Step 1: Write the failing tests** in `offer.test.ts`:
  - livre: `unitOffer(FREE_STATE())` → `{status:"available", canBuyWhole:true, canBuyShare:true, waitlist:false, sharesFree:4, slots:["free","free","free","free"]}`
  - 1 vendida + 1 reservada: `status:"partial"`, `canBuyWhole:false`, `canBuyShare:true`, `sharesFree:2`, `slots:["sold","reserved","free","free"]`
  - 3 vendidas + 1 reservada: `status:"reserved"`, `canBuyShare:false`, `waitlist:true`, `sharesFree:0`
  - 4 vendidas: `status:"sold"`, nenhum botão, `waitlist:false`
  - inteira vendida: `status:"sold"`, `slots` todos `"sold"`
  - inteira reservada: `status:"reserved"`, `waitlist:true`, `canBuyWhole:false`, `slots` todos `"reserved"`
  - `validateSaleState` recusa: `sharesSold:-1`; `sharesSold:5`; `sharesSold:3, sharesReserved:2`; `soldWhole:true, reservedWhole:true`; `soldWhole:true, sharesSold:1`; `reservedWhole:true, sharesReserved:1`; número não inteiro (`1.5`). Aceita `FREE_STATE()` e `{sharesSold:2, sharesReserved:2}`.
  - `adminFeePerOwner(400, 4)` → `100`; `adminFeePerOwner(400, 1)` → `400`; `adminFeePerOwner(400, 0)` → `400`.

- [ ] **Step 2: Run** `npx vitest run src/lib/sales/offer.test.ts`. Expected: FAIL (módulo não existe).

- [ ] **Step 3: Implement** `offer.ts`. Estado inválido passado a `unitOffer` não deve quebrar: limitar os números à faixa válida antes de calcular.

- [ ] **Step 4: Run** `npx vitest run src/lib/sales/offer.test.ts`. Expected: PASS.

- [ ] **Step 5: Commit** `feat(sales): sale rule for whole units, shares and reservations`.

---

### Task 2: Inventário estático (fallback)

**Files:**
- Create: `src/data/inventory.ts`
- Test: `src/data/inventory.test.ts`
- Modify: `src/data/aerial-map.ts` (tirar `studioId` por bloco e o comentário REVISAR; o tipo de studio passa a ser um só)

**Interfaces:**
- Consumes: `SaleState`, `FREE_STATE` (Task 1); `CondoBlock`, `condoUnits` (`src/data/aerial-map.ts`).
- Produces:
  - `const SALE_PRICES = { whole: 120000, share: 40000, sharesTotal: 4, adminFeeMonth: 400 } as const`
  - `interface InventoryUnit { code: string; block: CondoBlock; floor: 0 | 1; slot: number; wholePrice: number; sharePrice: number; adminFeeMonth: number; sale: SaleState }`
  - `interface Inventory { condominium: string; source: "db" | "static"; units: InventoryUnit[] }`
  - `const DEFAULT_CONDOMINIUM = "ingleses"`
  - `function staticInventory(condominium?: string): Inventory`

- [ ] **Step 1: Write the failing tests**: `staticInventory()` tem 16 unidades com códigos únicos, 8 por bloco, todas com `sale` igual a `FREE_STATE()`, preços de `SALE_PRICES` e `source:"static"`; os códigos batem com `condoUnits` (mesmos `code`, `block`, `floor`, `slot`).
- [ ] **Step 2: Run** `npx vitest run src/data/inventory.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** `inventory.ts` a partir de `condoUnits`. Em `aerial-map.ts`, os dois blocos passam a apontar para `"studio-compacto"` (o studio único; a página `studio-20m2` chega na etapa 4) e o comentário REVISAR sai.
- [ ] **Step 4: Run** `npx vitest run`. Expected: PASS (todos, inclusive os testes antigos do mapa).
- [ ] **Step 5: Commit** `feat(sales): static inventory of the 16 units as fallback`.

---

### Task 3: Banco local, migrations e acesso a dados

**Files:**
- Modify: `src/lib/migrations.ts` (adicionar `003_inventory`, `004_seed_ingleses`)
- Modify: `src/lib/migrations.test.ts` (aceitar `ON CONFLICT ... DO NOTHING` como idempotente)
- Modify: `src/lib/db.ts` (`ensureSchema` exportado; não roda migration em prévia)
- Create: `src/lib/deployment.ts`
- Create: `src/lib/inventory-db.ts`
- Test: `src/lib/deployment.test.ts`, `src/lib/inventory-db.test.ts` (integração; só roda com `TEST_DATABASE_URL`)
- Modify: `docs/OPERACAO.md` (como subir o Postgres local)

**Interfaces:**
- Consumes: `SaleState`, `validateSaleState` (Task 1); `InventoryUnit`, `Inventory`, `DEFAULT_CONDOMINIUM` (Task 2).
- Produces:
  - `function isReadOnlyDeployment(env?: NodeJS.ProcessEnv): boolean` (`VERCEL_ENV === "preview"`)
  - `function ensureSchema(sql: Sql): Promise<void>` (no-op em prévia)
  - `function listInventory(sql: Sql, condominium: string): Promise<InventoryUnit[]>` (ordem: bloco, andar, slot)
  - `function updateUnitSale(sql: Sql, condominium: string, code: string, next: SaleState): Promise<{ before: SaleState; after: SaleState }>` (transação: lê com `FOR UPDATE`, grava, insere histórico; lança erro se a unidade não existe ou o estado é inválido)

Tabelas de `003_inventory` (todas `CREATE TABLE IF NOT EXISTS`, CHECKs dentro do CREATE):
- `condominiums (id BIGSERIAL PK, slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL, street TEXT, district TEXT, city TEXT, state TEXT, postal_code TEXT, created_at TIMESTAMPTZ DEFAULT now())`
- `blocks (id BIGSERIAL PK, condominium_id BIGINT NOT NULL REFERENCES condominiums(id), slug TEXT NOT NULL, name TEXT NOT NULL, sort INT NOT NULL DEFAULT 0, UNIQUE (condominium_id, slug))`
- `units (id BIGSERIAL PK, block_id BIGINT NOT NULL REFERENCES blocks(id), code TEXT NOT NULL, floor SMALLINT NOT NULL, slot SMALLINT NOT NULL, whole_price INT NOT NULL, share_price INT NOT NULL, shares_total SMALLINT NOT NULL DEFAULT 4, admin_fee_month INT NOT NULL, sold_whole BOOLEAN NOT NULL DEFAULT FALSE, reserved_whole BOOLEAN NOT NULL DEFAULT FALSE, shares_sold SMALLINT NOT NULL DEFAULT 0, shares_reserved SMALLINT NOT NULL DEFAULT 0, updated_at TIMESTAMPTZ NOT NULL DEFAULT now(), UNIQUE (block_id, code), CHECK (shares_sold >= 0 AND shares_reserved >= 0 AND shares_sold + shares_reserved <= shares_total), CHECK (NOT (sold_whole AND reserved_whole)), CHECK ((NOT sold_whole AND NOT reserved_whole) OR (shares_sold = 0 AND shares_reserved = 0)))`
- `unit_status_history (id BIGSERIAL PK, unit_id BIGINT NOT NULL REFERENCES units(id), before JSONB NOT NULL, after JSONB NOT NULL, changed_at TIMESTAMPTZ NOT NULL DEFAULT now())`

`004_seed_ingleses`: condomínio `ingleses` ("Box Living Ingleses", Servidão Maria Reis Silva, 49, Ingleses, Florianópolis, SC, 88058-091); blocos `frente` ("Bloco da frente", sort 0) e `lado` ("Bloco lateral", sort 1); as 16 unidades com os preços da Task 2. Cada INSERT termina em `ON CONFLICT ... DO NOTHING`.

- [ ] **Step 1: Subir o Postgres local**: `docker run -d --name boxliving-pg -e POSTGRES_PASSWORD=dev -e POSTGRES_DB=boxliving -p 54329:5432 postgres:16-alpine`. Parar o servidor de desenvolvimento e subir de novo com `$env:POSTGRES_URL='postgres://postgres:dev@localhost:54329/boxliving'; npm run dev -- -p 3100` (variável do processo vence o `.env.local`). Registrar os dois comandos em `docs/OPERACAO.md`.
- [ ] **Step 2: Write the failing tests**:
  - `deployment.test.ts`: `isReadOnlyDeployment({VERCEL_ENV:"preview"})` → `true`; `"production"`, `"development"` e ausente → `false`.
  - `migrations.test.ts`: o teste de idempotência aceita `IF NOT EXISTS` ou `ON CONFLICT ... DO NOTHING`; continua recusando um `INSERT` sem `ON CONFLICT`.
  - `inventory-db.test.ts` (`describe.skipIf(!process.env.TEST_DATABASE_URL)`), com banco recriado no `beforeAll`: depois de `ensureSchema`, `listInventory(sql,"ingleses")` tem 16 unidades livres; rodar `ensureSchema` duas vezes não duplica nada; `updateUnitSale(...,"205",{...2 vendidas})` devolve `before` livre e `after` com 2, e grava 1 linha em `unit_status_history`; `updateUnitSale` com estado inválido lança erro e não muda a unidade; `UPDATE units SET shares_sold = 5` direto no SQL é recusado pelo CHECK; código inexistente (`"999"`) lança erro.
- [ ] **Step 3: Run** `npx vitest run src/lib` e, com `$env:TEST_DATABASE_URL='postgres://postgres:dev@localhost:54329/boxliving_test'`, `npx vitest run src/lib/inventory-db.test.ts`. Expected: FAIL.
- [ ] **Step 4: Implement** `deployment.ts`, as migrations, o `ensureSchema` e `inventory-db.ts`.
- [ ] **Step 5: Run** os mesmos comandos. Expected: PASS (o teste de integração roda, não é pulado).
- [ ] **Step 6: Commit** `feat(db): condominium, blocks and units tables with sale state and history`.

---

### Task 4: Leitura com cache e fallback (`getInventory`)

**Files:**
- Create: `src/lib/inventory.ts`
- Test: `src/lib/inventory.test.ts`

**Interfaces:**
- Consumes: `listInventory`, `ensureSchema`, `getDb` (Task 3); `staticInventory`, `Inventory` (Task 2).
- Produces:
  - `const INVENTORY_TAG = "inventory"`
  - `function loadInventory(condominium: string, read: () => Promise<InventoryUnit[] | null>): Promise<Inventory>` (pura em relação ao banco: `null` ou erro → estático, com `log.error`; lista vazia → estático)
  - `function getInventory(condominium?: string): Promise<Inventory>` (`unstable_cache` com `tags: [INVENTORY_TAG]`, `revalidate: 300`, chamando `loadInventory` com a leitura real)

- [ ] **Step 1: Write the failing tests** para `loadInventory`: leitura com 16 unidades → `source:"db"` e as unidades lidas; leitura que lança → `source:"static"` e 16 livres; leitura que devolve `null` (sem banco) → `source:"static"`; lista vazia → `source:"static"`.
- [ ] **Step 2: Run** `npx vitest run src/lib/inventory.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** `inventory.ts`.
- [ ] **Step 4: Run** `npx vitest run`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(sales): cached inventory read with static fallback`.

---

### Task 5: /admin com abas Unidades e Leads

**Files:**
- Create: `src/lib/same-origin.ts`, `src/lib/sale-form.ts`
- Test: `src/lib/same-origin.test.ts`, `src/lib/sale-form.test.ts`
- Create: `src/app/admin/layout.tsx` (cabeçalho com as abas e o aviso de prévia), `src/app/admin/actions.ts`, `src/app/admin/UnitRow.tsx` (client: mostra o estado resultante antes de salvar)
- Modify: `src/app/admin/page.tsx` (vira a tela de Unidades)
- Create: `src/app/admin/leads/page.tsx` (a tabela de leads que hoje está em `/admin`)
- Modify: `src/app/api/lead/route.ts` (em prévia responde `201` sem gravar e registra `lead.preview_skipped`)

**Interfaces:**
- Consumes: `unitOffer`, `validateSaleState` (Task 1); `listInventory`, `updateUnitSale`, `isReadOnlyDeployment` (Task 3); `INVENTORY_TAG` (Task 4).
- Produces:
  - `function isSameOrigin(origin: string | null, host: string | null): boolean`
  - `function parseSaleForm(form: FormData): { code: string; state: SaleState } | { error: string }` (campos: `code`, `sharesSold`, `sharesReserved`, `whole` = `"free" | "sold" | "reserved"`)
  - Server Action `saveUnitSale(prev: SaveResult | null, form: FormData): Promise<SaveResult>`, com `type SaveResult = { ok: true; code: string } | { ok: false; code?: string; error: string }`

- [ ] **Step 1: Write the failing tests**:
  - `isSameOrigin("https://www.boxliving.com.br","www.boxliving.com.br")` → `true`; `("http://localhost:3100","localhost:3100")` → `true`; `("https://evil.example","www.boxliving.com.br")` → `false`; `(null, "…")` → `false`; `("null","…")` → `false`.
  - `parseSaleForm`: `{code:"205", sharesSold:"2", sharesReserved:"1", whole:"free"}` → estado com 2 e 1; `whole:"sold"` → `soldWhole:true` e cotas zeradas; `sharesSold:"abc"` → `{error}`; `code` vazio → `{error}`; `whole:"x"` → `{error}`.
- [ ] **Step 2: Run** `npx vitest run src/lib/same-origin.test.ts src/lib/sale-form.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** os dois módulos.
- [ ] **Step 4: Implement** a Server Action: recusa em prévia ("Prévia: só leitura"), recusa origem diferente, valida com `parseSaleForm` + `validateSaleState`, grava com `updateUnitSale`, chama `revalidateTag(INVENTORY_TAG)` e `log.info("admin.unit_updated", { code, before, after })`. A tela de Unidades lista as 16 por bloco, com: código, andar, campos de cotas vendidas e reservadas (0–4), escolha inteira livre / vendida / reservada, o estado resultante (`unitOffer`) com os 4 slots, e um botão Salvar por linha com o resultado (`useActionState`). Sem banco configurado ou em prévia, mostra o aviso e os campos desabilitados.
- [ ] **Step 5: Run** `npm run typecheck`, `npm run lint`, `npx vitest run`. Expected: tudo verde.
- [ ] **Step 6: Verificar no navegador** (servidor local com o Postgres do Docker, `ADMIN_PASSWORD` de teste definido só no processo):
  - marcar `205` com 2 cotas vendidas → estado "Cotas disponíveis", 2 slots vendidos, e o histórico ganha 1 linha (`SELECT count(*) FROM unit_status_history`);
  - tentar 3 vendidas + 2 reservadas → erro na tela, nada gravado;
  - marcar `104` como inteira vendida → "Vendida"; voltar para livre;
  - aba Leads abre a lista atual e o CSV continua baixando;
  - prints em 1440 px e 375 px das duas abas.
- [ ] **Step 7: Commit** `feat(admin): units screen to mark sold and reserved shares`.

---

### Task 6: Fechamento da etapa

(As colunas `unit_code` e `option` em `leads` ficam para a etapa 3, junto com o formulário do painel.)

- [ ] **Step 1: Run** `npm run typecheck`, `npm run lint`, `npx vitest run` (com `TEST_DATABASE_URL`) e `npm run build` (com o servidor de desenvolvimento parado; subir de novo depois, com o Postgres do Docker).
- [ ] **Step 2: Verificar** que a home continua igual em 1440 px e 375 px (a etapa 1 não muda o site público).
- [ ] **Step 3: Relatar** ao dono com os prints do /admin; sem push nesta etapa (o push e a prévia vêm na etapa 6, ou antes se o dono pedir).
