# Box Living Studios — Landing Page

Landing page da **Box Living Studios**: locação de studios mobiliados
construídos a partir de containers. Página única, focada em conversão via
WhatsApp, com um formulário de lead opcional no painel de cada unidade.

- **Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS · `next/image` · `next/font` · Lucide React
- **Animações:** apenas CSS/Tailwind + IntersectionObserver (respeita `prefers-reduced-motion`)
- **Backend mínimo:** `/api/lead` grava os leads em Postgres; `/admin` lista e exporta (Basic Auth). Todos os CTAs levam ao WhatsApp

---

## Requisitos

- Node.js 18.18+ (recomendado 20 LTS)
- npm 9+

## Instalação e execução

```bash
npm install
npm run dev
```

Acesse http://localhost:3000

### Outros comandos

```bash
npm run build      # build de produção
npm run start      # sobe o build de produção localmente
npm run lint       # ESLint (next/core-web-vitals)
npm run typecheck  # checagem de tipos (tsc --noEmit)
npm test           # testes (Vitest)
```

Operação em produção (backup, staging, rollback, logs, senha do admin):
veja [`docs/OPERACAO.md`](./docs/OPERACAO.md).

---

## Estrutura

```text
src/
  app/
    layout.tsx          metadata, fontes, JSON-LD
    page.tsx            composição das seções
    globals.css         tokens de marca (CSS vars) + utilitários
    sitemap.ts / robots.ts
    icon.svg            favicon
    opengraph-image.tsx imagem social gerada em build
    api/lead/route.ts   endpoint que grava o lead no Postgres (com rate limit)
    admin/              painel de leads (Basic Auth) + /admin/export (CSV)
    studios/[slug]/     página de cada studio
    politica-de-privacidade/ · termos-de-uso/   páginas legais (LGPD)
    not-found.tsx · error.tsx · global-error.tsx  páginas de erro
  middleware.ts         protege /admin com usuário e senha
  components/
    layout/             Header, Footer, WhatsAppFloat, Logo, PageShell
    studio/             StudioDetail, StudioStatusBadge
    legal/              LegalDocument
    sections/           Hero, Concept, Benefits, Studios, GallerySection,
                        InteriorTour, Process, Amenities, Sustainability,
                        Location, Testimonials, Faq, FinalCta
    gallery/            Gallery (filtros + mosaico), GalleryLightbox
    lead/               LeadForm (formulário do painel da unidade)
    ui/                 Button, Badge, Section, Container, Accordion,
                        Reveal, SmartImage
  data/                 studios.ts, gallery.ts, amenities.ts, faq.ts,
                        testimonials.ts, benefits.ts, interior-tour.ts, process.ts
  config/
    site.ts             ⭐ configuração central (contatos, localização, flags)
  lib/                  cn.ts, whatsapp.ts, db.ts (Postgres + queries de leads),
                        migrations.ts, lead.ts (validação), rate-limit.ts,
                        auth.ts, csv.ts, log.ts, focus-trap.ts
                        (*.test.ts ao lado de cada módulo)
public/
  images/brand|containers|studios|location/
IMAGENS.md              guia completo de troca de fotos
```

---

## Personalização rápida — `src/config/site.ts`

É o único arquivo que a equipe comercial precisa abrir para o dia a dia.
Campos marcados com `// PREENCHER` dependem de dados do cliente.

| Campo | O que é |
|---|---|
| `contact.whatsapp` | Número **só com dígitos**: `55` + DDD + número. **Fonte única** de todos os links de WhatsApp. |
| `contact.whatsappLabel` | Número formatado para exibição |
| `contact.email` | E-mail de contato |
| `social.instagram` / `instagramHandle` | Instagram (deixe vazio para ocultar) |
| `location.isConfirmed` | `false` → mostra "Localização estratégica — detalhes em breve" e **não** renderiza mapa |
| `location.region` / `addressLine` | Região e endereço |
| `location.mapEmbedUrl` | URL de incorporação do Google Maps (só usada se `isConfirmed: true`) |
| `location.nearby` | Lista de pontos de interesse `{ label, detail }` |
| `features.showBeforeAfter` | Liga/desliga a seção "Do container ao lar" |
| `features.showAmenities` | Liga/desliga a seção "Comodidades" (conteúdo demonstrativo) |
| `features.showTestimonials` | Só ative com depoimentos reais em `src/data/testimonials.ts` |
| `privacyPolicyUrl` | Link da política de privacidade |

### Outros conteúdos editáveis

| Conteúdo | Arquivo |
|---|---|
| Unidades / status / preços / metragens / itens inclusos | `src/data/studios.ts` |
| Galeria (src, alt, caption, category) | `src/data/gallery.ts` |
| Comodidades (demonstrativas — revisar) | `src/data/amenities.ts` |
| FAQ | `src/data/faq.ts` |
| Depoimentos | `src/data/testimonials.ts` |
| Blocos do tour interno | `src/data/interior-tour.ts` |
| Etapas do processo | `src/data/process.ts` |
| Benefícios | `src/data/benefits.ts` |
| Cores da marca | `src/app/globals.css` (`:root`) |

---

## Trocar o logo

O logo oficial fica em `public/images/brand/box-living-logo-studios.png` e é
renderizado por `src/components/layout/Logo.tsx`. No rodapé escuro, a versão
clara é gerada por filtro CSS (`variant="light"`), sem arquivo separado.

Para trocar:

1. Substitua o PNG mantendo o nome (ou atualize o `src` em `Logo.tsx`).
2. Se a proporção mudar, atualize `LOGO_ASPECT` em `Logo.tsx`
   (hoje `820 / 650`, largura / altura do arquivo).

### Cor da marca

Verde-assinatura: **Suvinil "Trilha na Mata" (N874) = `#6d7c5f`**, em
`src/app/globals.css` como `--color-olive`. Para textos, botões e rodapé o site
usa `--color-olive-dark` (`#384a2c`, o mesmo verde escurecido) para garantir
contraste **WCAG AA**. Ajuste os dois tokens juntos se trocar o verde.

---

## Trocar as fotos dos containers

Resumo (guia completo em [`IMAGENS.md`](./IMAGENS.md)):

1. Salve os arquivos em `public/images/containers/` (e `studios/`, `location/`).
2. Use `.webp` ou `.avif`, 1600–2200 px para o hero, 1000–1600 px para galeria.
3. Mantenha os **mesmos nomes de arquivo** para não editar nada, **ou**
   atualize os campos `src` nos arquivos em `src/data/`.
4. Sempre preencha o `alt` (descrição objetiva) no arquivo de dados.

Enquanto um arquivo real não existir, o site exibe um placeholder com o nome
esperado — nada quebra.

---

## Imagem social (Open Graph)

Gerada automaticamente em build por `src/app/opengraph-image.tsx`.
Para usar uma foto real: apague esse arquivo e coloque um
`src/app/opengraph-image.jpg` (1200×630).

---

## Captura de leads (painel da unidade)

No painel de cada unidade do mapa, o link **"Receber planta e condições"** abre
um formulário opcional com Nome, Celular e E-mail (com aceite da política de
privacidade). O lead vai para o banco Postgres com a unidade e a opção de
interesse (inteira, cota ou lista de espera). Nada abre sozinho.

O botão do fim da página (seção "Vamos conversar") é **só o link do WhatsApp** —
não tem mais formulário.

### 1. Criar o banco (Vercel Postgres / Neon) — ~1 min

1. No painel da Vercel, abra o projeto → aba **Storage** → **Create Database**.
2. Escolha **Postgres (Neon)** → **Continue** → região mais próxima → **Create**.
3. Em **Connect Project**, conecte ao projeto `container` nos ambientes
   Production, Preview e Development.
   → Isso injeta `POSTGRES_URL` (e afins) automaticamente. **Nada mais a fazer** —
   a tabela `leads` é criada sozinha no primeiro envio.

### 2. Definir a senha do painel `/admin`

Em **Settings → Environment Variables**, adicione:

| Variável | Valor |
|---|---|
| `ADMIN_PASSWORD` | uma senha forte (obrigatório) |
| `ADMIN_USER` | opcional, padrão `admin` |

Faça **Redeploy** para as variáveis entrarem em vigor.

### 3. Ver e exportar os leads

- Acesse **`/admin`** — o navegador pede usuário e senha (as de cima).
- Tabela com todos os leads (mais recentes primeiro) + botão **Baixar CSV**.
- `/admin` e `/api` ficam fora do Google (`robots.txt` + `noindex`).

### Rodar localmente com banco

Crie `.env.local` (veja `.env.example`) com:

```bash
POSTGRES_URL=postgres://...        # string "pooled" do Neon/Vercel
ADMIN_PASSWORD=alguma-senha
```

Depois de criar o banco na Vercel você pode puxar as variáveis com
`vercel env pull .env.local`. Sem `POSTGRES_URL`, o formulário responde com erro
honesto (não finge que salvou) e o `/api/lead` retorna 503.

---

## Deploy na Vercel

1. Suba o projeto para um repositório Git (GitHub/GitLab/Bitbucket).
2. Em [vercel.com](https://vercel.com) → **Add New → Project** → importe o repositório.
3. A Vercel detecta Next.js automaticamente. Não é necessário configurar build.
4. **Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` — URL pública final (ex.: `https://www.boxliving.com.br`). Opcional.
   - `POSTGRES_URL` — criado automaticamente ao adicionar o banco (ver seção acima).
   - `ADMIN_PASSWORD` — senha do painel `/admin` (obrigatório para o painel funcionar).
5. **Deploy**. Depois, conecte o domínio em **Settings → Domains**.

Deploy por CLI:

```bash
npm i -g vercel
vercel        # preview
vercel --prod # produção
```

---

## Acessibilidade e performance

- Mobile first, funcional a partir de 320 px
- Navegação completa por teclado, foco visível, HTML semântico
- Galeria/lightbox com focus trap, `Esc`, clique fora e setas ← →
- Contraste WCAG AA nos textos
- `prefers-reduced-motion` respeitado
- Status dos studios não depende só de cor (rótulo + ícone)
- Uma única imagem com `priority` (hero); demais com `lazy`

---

## Dados comerciais pendentes (cliente)

Ver seção final desta entrega / comentários `// PREENCHER` e `// REVISAR` no código:

- Número de WhatsApp e e-mail oficiais
- Instagram
- Endereço / região e URL do mapa
- Metragens, capacidade e valores de cada studio
- Lista definitiva de itens inclusos por unidade
- Lista real de comodidades (as atuais são demonstrativas)
- Política para pets
- Depoimentos reais autorizados
- Fotos reais (logo, containers, studios, região)
- Detalhes técnicos de isolamento térmico/acústico
- Política de privacidade (URL/página)
