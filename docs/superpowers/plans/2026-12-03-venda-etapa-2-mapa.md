# Venda, etapa 2: mapa com estados, painel e WhatsApp

> Execução: superpowers:executing-plans (inline, escolhido pelo dono). Passos com TDD.

**Goal:** o mapa aéreo mostra o estado de venda de cada unidade e, ao clicar, um painel
com as cotas, os preços, a taxa e os botões de WhatsApp com a mensagem da unidade.

**Architecture:** a home (server) lê `getInventory()` e passa o inventário ao mapa
(client). Regras de apresentação e mensagens ficam em funções puras testadas
(`src/lib/sales/present.ts`, `src/lib/sales/whatsapp-sale.ts`); os componentes só
desenham. Eventos de medição passam por `track()` (sem GA ainda: vira no-op).

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-03-venda-design.md` (seções 2, 5 e 8).

## Global Constraints

- Inteira R$ 120.000 (até 3x); cota R$ 40.000 (à vista); 4 cotas; taxa R$ 400/mês por
  container, dividida entre os cotistas. Valores vêm de `SALE_PRICES` / do inventário.
- Botões: disponível → "Comprar inteira" e "Comprar cota"; parcial → só cota; reservada
  (inteira ou sem cota livre) → "Entrar na lista de espera"; vendida → nenhum.
- Sem promessa de retorno, renda ou valorização; sem urgência falsa.
- Mensagens de WhatsApp no idioma ativo, com unidade, bloco, andar, opção e preço.
- A churrasqueira continua como está.
- Só leitura em prévias (etapa 1) continua valendo; nada desta etapa grava no banco.

## Review Focus

1. Unidade com estado inválido vindo do banco (ex.: 3 vendidas + 2 reservadas): o mapa
   não quebra e não oferece compra a mais (`unitOffer` limita; teste em present).
2. Inventário estático (banco fora): todas livres, sem erro (já coberto na etapa 1).
3. "Resta 1 cota" no singular, nos 3 idiomas (teste em whatsapp-sale).
4. Unidade do mapa sem linha no inventário: aparece como livre? Não: aparece
   "Em breve" e não abre (teste em present: `unitFor` devolve undefined).
5. Esc fecha o painel e o zoom volta; foco no teclado abre a unidade (browser).

---

### Task 1: Apresentação da venda (`src/lib/sales/present.ts`)

- `formatBRL(value: number, locale: Locale): string` → pt/es "R$ 120.000", en "R$ 120,000".
- `OFFER_STATUS_LABEL: Record<OfferStatus, L10n>` (Disponível / Cotas disponíveis /
  Reservada / Vendida, nos 3 idiomas).
- `purchaseOptions(offer: Offer): SaleOption[]` com `SaleOption = "whole" | "share" | "waitlist"`.
- `priceLine(unit: InventoryUnit, locale): string` para o cartão do hover:
  "R$ 120.000 ou cotas de R$ 40.000" / "2 de 4 cotas livres · R$ 40.000" / "Reservada" / "Vendida".
- `feeLine(unit, owners, locale)` com a parte por cotista (`adminFeePerOwner`).
- Testes: cada estado, singular de cota, en com vírgula, estado inválido.

### Task 2: Mensagens de WhatsApp da unidade (`src/lib/sales/whatsapp-sale.ts`)

- `unitWhatsAppMessage({ unit, option, sharesFree, locale }): string`, textos do spec
  (pt) e equivalentes es/en; lista de espera: "quero entrar na lista de espera".
- Link com `buildWhatsAppUrl` (já existe).
- Testes: as duas mensagens do spec literalmente, singular/plural, es e en.

### Task 3: Medição (`src/lib/analytics.ts`)

- `track(event: AnalyticsEvent, params)` chama `window.gtag("event", ...)` se existir;
  senão não faz nada. Eventos: `unit_click`, `whatsapp_click`, `available_filter`.
- Testes: com e sem `gtag`.

### Task 4: Mapa e painel

- `page.tsx`: `async`, `getInventory()`, `export const revalidate = 300`; passa
  `inventory` para `CondoAerialSection`.
- `CondoScene`: `SceneUnit` ganha `status` e `dimmed`; a fachada leva a cor do estado,
  com contorno no hover e na seleção.
- `CondoAerialSection`: legenda, filtro "Mostrar só disponíveis", cartão escuro no hover
  (unidade, bloco, andar, estado, `priceLine`), Esc fecha.
- `UnitPanel` (novo, painel escuro): número, bloco, andar, "Studio 20 m²", estado,
  4 slots, preços conforme a regra, taxa e parte por cotista, abas Planta/Vídeo,
  botões de WhatsApp conforme `purchaseOptions`, `track` nos cliques.
- O link "Receber planta e condições" (formulário) fica para a etapa 3, com o modal.

### Task 5: Fechamento

- typecheck, lint, testes, build; navegador em 1440 e 375 com 205 parcial e 104 vendida
  (banco local), prints ao dono. Revisão final da branch.
