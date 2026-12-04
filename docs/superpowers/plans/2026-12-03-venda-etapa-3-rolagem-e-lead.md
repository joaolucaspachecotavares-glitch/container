# Venda, etapa 3: rolagem do mapa, primeira tela e lead no painel

> Execução: superpowers:executing-plans (inline, escolhido pelo dono). Passos com TDD.

**Goal:** a página rola normalmente por cima do mapa, a primeira tela diz o que é,
onde fica e quanto custa (com o único H1 e o WhatsApp), e o lead deixa de ser um
modal automático: vira um formulário opcional no painel da unidade, gravando a
unidade e a opção.

**Spec:** `docs/superpowers/specs/2026-12-03-venda-design.md` (seções 3, 4 e 6).

## Global Constraints

- Desktop: a roda rola a página; zoom só com Ctrl/⌘ + roda, com o aviso
  "Use Ctrl + roda do mouse para aproximar" (⌘ no Mac).
- Celular: o mapa não captura o dedo; "Toque para explorar" liga o modo interativo;
  dois dedos movem e aproximam.
- Único H1: "Studios container à venda em Ingleses, Florianópolis" (es/en
  equivalentes), com "a partir de R$ 40.000 a cota", inteiro por R$ 120.000, taxa de
  R$ 400/mês e o botão do WhatsApp. O Hero perde o H1. Valores vêm de `SALE_PRICES`.
- O H1 não fica dentro de `Reveal` (que esconde até o JS): ele é o LCP.
- O modal de lead não abre mais sozinho; o formulário fica no painel da unidade.
- Leads ganham unidade e opção; /admin e CSV mostram as duas.
- Em modo só leitura nada grava (etapa 1).

## Review Focus

1. Lead com `unitCode`/`option` forjados (texto longo, SQL, opção inválida): grava
   `null`, nunca o valor cru (teste em `parseLeadContext`).
2. Banco antigo sem as colunas novas (produção antes do merge): a migration 005 só
   acrescenta colunas (`IF NOT EXISTS`); `listLeads` funciona depois dela.
3. Trackpad: pinça no Mac manda `wheel` com `ctrlKey`; precisa aproximar.
4. Dois dedos: a página não rola enquanto dois dedos movem o mapa (teste da conta
   `twoFingerView`; o gesto real só num celular).
5. Primeira tela sem JS: H1, preço e WhatsApp visíveis (HTML do servidor).

---

### Task 1: Unidade e opção no lead

- Migration `005_leads_unit_option`: `unit_code TEXT`, `sale_option TEXT`
  (`option` é palavra do SQL; a coluna se chama `sale_option`).
- `parseLeadContext(body): { unitCode: string | null; saleOption: SaleOption | null }`
  em `src/lib/lead.ts`: código `^\d{3}$`, opção em `whole|share|waitlist`.
- `/api/lead`, `insertLead`, `listLeads`, aba Leads (colunas Unidade, Opção) e CSV.

### Task 2: Formulário de lead no painel

- `LeadForm` (novo, extraído do modal) com `source`, `unitCode`, `saleOption`.
- No `UnitPanel`: link "Receber planta e condições" abre o formulário dentro do
  painel; com inteira e cota à venda, a pessoa escolhe a opção.
- Remove `LeadGateModal` da home e o arquivo.

### Task 3: Rolagem e gestos do mapa

- `wheel`: sem Ctrl/⌘ não faz nada (a página rola) e mostra o aviso por 1,8 s.
- Toque: `touch-action: pan-y` fora do modo explorar; um dedo não arrasta o mapa.
  "Toque para explorar" / "Concluir" liga e desliga o modo (`touch-action: none`).
- Dois dedos: `twoFingerView(start, a0, b0, a1, b1)` pura e testada; listener de
  `touchmove` não passivo que cancela a rolagem só com 2 dedos.

### Task 4: Primeira tela

- Seção do mapa vira a primeira tela: eyebrow, H1, linha de preço, WhatsApp
  (mensagem geral de compra), depois o mapa. Hero: `h1` → `h2`.

### Task 5: Fechamento

- typecheck, lint, testes (com o banco local), build; navegador em 1440 e 375:
  rolar por cima do mapa, Ctrl+roda, modo explorar, primeira tela, enviar um lead
  pelo painel e ver unidade/opção no /admin e no CSV. Revisão final da etapa.
