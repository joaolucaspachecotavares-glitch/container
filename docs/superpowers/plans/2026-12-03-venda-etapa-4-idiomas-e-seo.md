# Venda, etapa 4: rotas pt/es/en e SEO

> Execução: superpowers:executing-plans (inline, escolhido pelo dono). Passos com TDD.

**Goal:** `/`, `/es` e `/en` (e as internas) viram páginas reais, renderizadas no
servidor no idioma certo, com metadata, hreflang, sitemap e dados estruturados
próprios; o studio único fica em `/studios/studio-20m2`, com 301 das páginas antigas.

**Architecture:** todas as páginas públicas passam para `src/app/[locale]/`, cujo
`layout.tsx` é o layout raiz (`<html lang>` pelo parâmetro). O middleware reescreve
os caminhos sem prefixo para `/pt/...` (o português fica sem prefixo na URL) e
redireciona `/pt/...` para o caminho sem prefixo. O idioma deixa de vir do
localStorage: vem da URL, e o seletor troca de URL. O /admin vira um layout raiz
próprio. Regras de caminho, metadata e dados estruturados ficam em funções puras
testadas (`src/i18n/paths.ts`, `src/lib/seo.ts`, `src/lib/structured-data.ts`).

**Tech Stack:** Next.js 15 (App Router, middleware, `generateMetadata`,
`generateStaticParams`), React 19, TypeScript, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-03-venda-design.md` (seções 7 e 2).

## Global Constraints

- Rotas `/` (pt-BR), `/es`, `/en`; `<html lang>`, title, description, OG e canonical
  próprios; hreflang pt-BR, es, en e x-default → `/`.
- Sem redirecionamento pelo idioma do navegador.
- Internas por idioma: `/studios/studio-20m2`, `/es/studios/studio-20m2`,
  `/en/studios/studio-20m2`. `/studios/studio-compacto` e `/studios/studio-duo` (e as
  versões es/en) → 301 para a nova.
- Sitemap com as alternâncias de idioma.
- Title/description com intenção de compra e local; es natural para o público
  argentino; sem promessa de retorno, renda ou valorização.
- Dados estruturados verdadeiros: Organization, o condomínio com endereço completo
  (Servidão Maria Reis Silva, 49 – Ingleses, Florianópolis/SC, CEP 88058-091),
  FAQPage, BreadcrumbList nas internas. Sem nota ou avaliação.
- OG por idioma, sem preço de locação.
- O resto dos textos (seções, FAQ, página do studio) é da etapa 5.

## Review Focus

1. `/pt` e `/pt/...` não podem existir como cópia: 301 para o caminho sem prefixo.
2. `/admin`, `/api`, `/og`, `sitemap.xml`, `robots.txt` e arquivos de `/public` não
   passam pela reescrita de idioma (teste de `routeLocale` e do matcher).
3. Caminho que começa com "es"/"en" sem ser o idioma (`/espaco`, `/english`) cai no
   português, não no espanhol.
4. Admin salva → as três versões da home atualizam (mesma tag do inventário).
5. JSON-LD com texto que contenha `</script>` não quebra a página (escape de `<`).

---

### Task 1: Caminhos por idioma (`src/i18n/paths.ts`)

- `localePath(locale, path)`: pt sem prefixo; es/en com prefixo; aceita `#âncora`.
- `stripLocale(pathname): { locale, path }` (aceita `/pt/...` também).
- `switchLocalePath(pathname, target)`.
- `routeLocale(pathname)`: `{ action: "redirect" | "rewrite" | "next", path? }`.
- Middleware: `/admin` continua com Basic Auth; o resto usa `routeLocale`. Matcher
  exclui `_next`, `api`, `og` e arquivos com extensão.

### Task 2: Páginas em `[locale]`

- `src/app/[locale]/layout.tsx` (raiz: `<html lang>`, `LocaleProvider locale`,
  `generateStaticParams` com os 3 idiomas); home, studio, política, termos,
  not-found e um `[...rest]` que chama `notFound()`; `error.tsx` também.
- `/admin/layout.tsx` vira raiz (html, body, fonte, css).
- `LocaleProvider` recebe o idioma; `useLocale()` ganha `href(path)`; sai o
  localStorage. Seletor vira link (`track("language_change")`). Todos os links
  internos passam por `href()`.

### Task 3: Studio 20 m² e 301

- `studios` com um item `studio-20m2` ("Studio 20 m²"); o mapa aponta para ele.
- `next.config.mjs`: redirects 301 de `studio-compacto`/`studio-duo` (com e sem
  `/es`, `/en`). Teste importa o config.

### Task 4: SEO

- `src/lib/seo.ts`: `pageAlternates(locale, path)`, `pageMetadata(locale, path,
  { title, description })` (canonical, hreflang, OG por idioma com `/og/<locale>`),
  textos da home por idioma.
- `src/app/og/[locale]/route.tsx`: imagem social por idioma.
- `src/lib/structured-data.ts`: `organizationLd`, `condoLd(locale)`,
  `faqLd(locale)`, `breadcrumbLd(items)`, `jsonLdHtml(data)` (escapa `<`).
- `sitemap.ts`: cada página nos 3 idiomas, com `alternates.languages`.

### Task 5: Fechamento

- typecheck, lint, testes, build; navegador em 1440 e 375: `/`, `/es`, `/en`, troca
  de idioma, `/studios/studio-compacto` → 301, `/pt` → 301, HTML do servidor com
  `lang`, hreflang e JSON-LD; revisão final da etapa.
