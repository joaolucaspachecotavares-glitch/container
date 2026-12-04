# Box Living: de locação para venda (design)

Data: 2026-12-03. Branch: `feat/venda`. Nada vai para a `main` sem aprovação do dono.

## 1. Objetivo

O site deixa de oferecer locação e passa a vender as unidades (containers) do
condomínio de Ingleses, inteiras ou em cotas. Sucesso:

- A primeira tela diz o que é, onde fica e quanto custa, com o botão do WhatsApp.
- A pessoa escolhe uma unidade livre no mapa e cai no WhatsApp com a mensagem
  pronta daquela unidade e daquela opção (inteiro ou cota), no idioma ativo.
- O status das unidades muda pelo /admin, sem deploy.
- As versões pt, es e en são páginas reais, indexáveis.

## 2. Regras do negócio (confirmadas pelo dono)

| Tema | Regra |
| --- | --- |
| Preço inteiro | R$ 120.000. Pagamento em até 3x. |
| Preço da cota | R$ 40.000. No máximo 4 cotas por container. Só à vista. |
| Venda inteira bloqueada | Se qualquer cota foi vendida ou reservada, a unidade só oferece cota. |
| Vendido | Vendida inteira, ou 4 cotas vendidas. Sem botão de compra. |
| Reservado | O admin marca a unidade inteira como reservada, ou N cotas reservadas. Cota reservada conta como ocupada. Unidade inteira reservada: sem botão de compra, painel oferece lista de espera pelo WhatsApp. |
| Taxa de administração | R$ 400/mês por container, dividida entre os cotistas (R$ 100 cada com 4). |
| O que a taxa cobre | Manutenção do container; limpeza e conservação das áreas comuns (jardim, churrasqueira); gestão de hóspedes e da locação; segurança ou portaria. |
| O que se compra | O container, com direito de uso. Não inclui fração do terreno. |
| Uso pelo dono | Inteiro: 4 meses por ano, sem limite de semanas seguidas. Cota: 1 mês por ano por cotista, no máximo 1 semana seguida. Agendamento: a definir (FAQ diz que é combinado com a Box Living e detalhado no contrato). |
| Meses sem uso | A Box Living aluga a unidade. Inteiro: o dono recebe 100% da locação. Cota: a receita é dividida 25% para cada cotista. |
| Documento | Contrato particular de compra e venda com cessão de uso. |
| Visita | Agendada pelo WhatsApp. |
| Produto | Um só: "Studio 20 m²". Compacto e Duo deixam de existir na venda (planta e tamanho iguais). |
| Status hoje | As 16 unidades estão livres. |
| Registro / CRECI | Nenhum ainda. Espaço previsto no rodapé, escondido até haver dados. |
| Endereço do condomínio | Servidão Maria Reis Silva, 49 – Ingleses, Florianópolis/SC, CEP 88058-091. O endereço da Place Holding fica só no jurídico. |

### Cuidados legais (não negociáveis)

- O dono está preparando um "contrato de investimento" com advogado e contador. A
  oferta de cotas com locação gerida pela própria Box Living se parece com um
  contrato de investimento coletivo (como os condo-hotéis), que a CVM pode exigir
  registro ou dispensa antes de anunciar. **A branch só vai para a `main` depois
  que o advogado liberar a oferta pública.**
- Nenhum texto promete rentabilidade, retorno, renda, ocupação ou valorização.
  Sem valores de diária, renda estimada ou comparação com aplicações.
- A divisão da receita de locação aparece só no FAQ, de forma factual ("conforme
  o contrato"), marcada para revisão do advogado.
- Sem urgência falsa: "últimas unidades" só se os dados do banco disserem.
- Termos de uso e política de privacidade: ajustar a parte de locação e incluir
  cookies (GA4), sem inventar cláusula, marcados para revisão do advogado.

## 3. Dados

### Banco (Postgres/Neon, migrations em `src/lib/migrations.ts`)

Novas tabelas, pensadas para vários condomínios:

- `condominiums` (id, slug, name, address fields, created_at)
- `blocks` (id, condominium_id, slug, name, sort)
- `units` (id, block_id, code "101", floor, slot, whole_price, share_price,
  shares_total default 4, admin_fee_month, sold_whole bool, reserved_whole bool,
  shares_sold int, shares_reserved int, updated_at), com CHECKs:
  `shares_sold + shares_reserved <= shares_total`; venda ou reserva inteira exclui
  cotas e vice-versa.
- `unit_status_history` (unit_id, before, after, changed_at): trilha de cada
  mudança feita no admin.
- `leads` ganha `unit_code` e `option` ("whole" | "share") opcionais.

A carga inicial (seed) cria o condomínio de Ingleses, os 2 blocos e as 16
unidades livres, numa migration idempotente.

### Regra de venda

Uma função pura, `unitOffer(unit)`, devolve o estado (`available`, `partial`,
`reserved`, `sold`), as opções de compra (`whole`, `share`), as cotas livres e os
4 slots (`sold` | `reserved` | `free`). Mapa, painel, WhatsApp, admin e dados
estruturados usam só ela. Testada com todos os casos de borda.

### Leitura e fallback

- A home é estática com revalidação: lê o banco no servidor; o /admin chama
  `revalidateTag` ao salvar, então a mudança aparece em segundos, sem deploy.
- Se o banco falhar ou as tabelas não existirem, usa os dados estáticos de
  `src/data` (todas livres) e registra o erro no log.

### Prévias e testes

- Em prévia (`VERCEL_ENV=preview`): só leitura. O /admin não grava e as
  migrations novas não rodam. Um aviso no /admin explica isso.
- Testes locais do admin: Postgres temporário no Docker, nunca o Neon.
- As migrations novas rodam em produção só depois do merge aprovado.

## 4. Admin

- `/admin` passa a ter duas abas: Unidades e Leads.
- Unidades: tabela com as 16 unidades por bloco; para cada uma, cotas vendidas
  (0–4), cotas reservadas, vendida inteira, reservada inteira. Mostra o estado
  resultante de `unitOffer` antes de salvar. Erros de regra aparecem na tela.
- Gravação por Server Action com checagem de origem (proteção contra envio
  forjado, já que o Basic Auth é enviado pelo navegador automaticamente).
- Leads: a tabela atual, mais unidade e opção.

## 5. Mapa no estilo ARBO

Referência estudada em modelo-arbo.vercel.app: o mapa é a primeira tela, com o
título por cima e a dica "passe o mouse"; hover com contorno fino e cartão escuro;
clique com transição e painel lateral escuro; Esc fecha.

- Cor por estado em cada fachada: Disponível, Cotas disponíveis, Reservado,
  Vendido. Legenda visível. Filtro "mostrar só disponíveis" (apaga as outras).
- Hover: cartão com unidade, bloco, andar, estado e preço
  ("R$ 120.000 ou cotas de R$ 40.000" / "2 de 4 cotas livres · R$ 40.000" /
  "Reservada" / "Vendida").
- Clique: zoom na unidade e painel com número, bloco, andar, 20 m², estado, os 4
  slots de cota, preço inteiro e/ou cota conforme a regra, taxa de R$ 400/mês
  (e a parte por cotista), abas Planta e Vídeo, botões de WhatsApp e o link
  opcional "Receber planta e condições" (formulário de lead).
- Botões: inteira disponível → "Comprar inteira" e "Comprar cota"; parcial → só
  "Comprar cota"; reservada inteira → "Entrar na lista de espera"; vendida →
  nenhum.
- Mensagens do WhatsApp por idioma, por exemplo:
  - "Olá! Tenho interesse em comprar a unidade 104 (bloco da frente, térreo) da
    Box Living INTEIRA, por R$ 120.000."
  - "Olá! Tenho interesse em comprar 1 cota da unidade 205 (bloco lateral,
    superior) da Box Living, por R$ 40.000. Vi que restam 2 cotas."
- A churrasqueira continua como está.

## 6. Rolagem e primeira tela

- Desktop: roda do mouse rola a página; zoom só com Ctrl/⌘ + roda, com o aviso
  "Use Ctrl + roda do mouse para aproximar" quando a pessoa rola sobre o mapa.
- Celular: o mapa não captura o dedo. Botão "Toque para explorar" ativa o modo
  interativo; arrastar com dois dedos também move. Rolagem normal no resto.
- O mapa vira a primeira tela, com o único H1 ("Studios container à venda em
  Ingleses, Florianópolis" e equivalentes), "a partir de R$ 40.000 a cota",
  inteiro por R$ 120.000, taxa de R$ 400/mês e o botão do WhatsApp. O Hero atual
  deixa de ter H1.
- Espaço do mapa reservado (aspect-ratio), para nada pular. O texto do H1 é o
  maior elemento visível (LCP), não o mapa.
- Modal de lead: não abre mais sozinho. Vira o formulário opcional do painel.

## 7. Idiomas e SEO

- Rotas `/` (pt-BR), `/es`, `/en`, renderizadas no servidor no idioma certo, com
  `<html lang>`, title, description, OG e canonical próprios, hreflang (pt-BR, es,
  en, x-default → `/`). O seletor troca de URL. Sem redirecionamento pelo idioma do
  navegador; no máximo uma sugestão discreta.
- Páginas internas por idioma: `/studios/studio-20m2`, `/es/studios/...`,
  `/en/studios/...`. As antigas `/studios/studio-compacto` e `/studios/studio-duo`
  redirecionam (301) para a nova.
- Sitemap com as alternâncias de idioma.
- Title/description com intenção de compra e local (comprar studio container em
  Ingleses, Florianópolis; equivalentes naturais em es para o público argentino e
  em en).
- Dados estruturados verdadeiros: Organization (Place Holding / Box Living), o
  condomínio com endereço completo (Place/Residence), FAQPage, BreadcrumbList nas
  internas. Sem nota ou avaliação.
- Estrutura escalável: componentes e dados recebem "qual condomínio". A rota
  `/condominios/<slug>` só é criada quando houver o segundo, para a home não ficar
  duplicada.
- Imagem de compartilhamento (OG) por idioma, sem preço de locação.

## 8. Medição

- GA4, carregado só depois do aceite no aviso de cookies (Consent Mode, padrão
  negado). O ID vem de `NEXT_PUBLIC_GA_ID`; sem ID, nada carrega.
- Eventos: `unit_click` (unidade, estado), `whatsapp_click` (unidade, opção
  inteiro/cota/espera/geral), `language_change`, `available_filter`.
- O aviso fica fixo no rodapé, sem empurrar conteúdo.

## 9. Textos

- Tirar a locação de tudo: seções, cards, página do studio, FAQ, WhatsApp,
  metadados, dados estruturados, OG, `package.json`.
- Revisar REVISAR/PREENCHER; remover o alerta sobre a planta igual.
- Corrigir "serão informadas pelo cliente" → "o cliente será informado", se
  existir.
- FAQ de compra: como funciona a cota, o que a taxa cobre, o uso por ano, o que
  acontece nos meses sem uso, o que acontece quando as cotas acabam, documento,
  pagamento, visita.
- Tabela ANTES → DEPOIS de todos os textos, por arquivo, enviada ao dono antes do
  commit dos textos.

## 10. Etapas e verificação

1. Branch + modelo de dados (banco, regra, admin).
2. Mapa com estados, painel e WhatsApp.
3. Rolagem, primeira tela, modal de lead.
4. Rotas pt/es/en e SEO.
5. Textos (tabela antes → depois), GA4 e aviso de cookies.
6. Push da branch e link da prévia da Vercel.

Ao fim de cada etapa: typecheck, lint, testes, build, e o site aberto no
navegador do app em 1440 px e 375 px, com prints enviados ao dono.

## 11. Depende do dono

- Liberação do advogado para a oferta pública (antes do merge).
- ID do GA4.
- Registro do empreendimento e CRECI, quando existirem.
- Fora do site: Search Console por idioma, Perfil da Empresa no Google com o
  endereço do condomínio, links de outros sites, avaliações reais.
