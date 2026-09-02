# Box Living Studios — Landing Page

Landing page da **Box Living Studios**: locação de studios mobiliados
construídos a partir de containers. Página única, focada em conversão via
WhatsApp, com formulário de interesse como conversão secundária.

- **Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS · `next/image` · `next/font` · Lucide React
- **Animações:** apenas CSS/Tailwind + IntersectionObserver (respeita `prefers-reduced-motion`)
- **Sem backend:** o formulário e todos os CTAs encaminham para o WhatsApp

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
```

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
  components/
    layout/             Header, Footer, WhatsAppFloat, Logo
    sections/           Hero, Concept, Benefits, Studios, GallerySection,
                        InteriorTour, Process, Amenities, Sustainability,
                        Location, Testimonials, Faq, FinalCta
    gallery/            Gallery (filtros + mosaico), GalleryLightbox
    forms/              InterestForm
    ui/                 Button, Badge, Section, Container, Accordion,
                        Reveal, SmartImage
  data/                 studios.ts, gallery.ts, amenities.ts, faq.ts,
                        testimonials.ts, benefits.ts, interior-tour.ts, process.ts
  config/
    site.ts             ⭐ configuração central (contatos, localização, flags)
  lib/                  cn.ts, whatsapp.ts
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

O logo atual (`public/images/brand/box-living-logo.svg` e
`box-living-logo-light.svg`) é um **placeholder editorial** recriado a partir da
referência do cliente.

### Opção 1 — logo oficial em PNG (recomendado pelo briefing)

1. Salve o arquivo em `public/images/brand/box-living-logo.png`
   (e, se tiver, uma versão clara em `box-living-logo-light.png`).
2. Abra `src/components/layout/Logo.tsx` e troque a extensão `.svg` por `.png`
   nas duas linhas do `src`.
3. Ajuste a proporção: a `height` é calculada como
   `width * (60 / 168)`. Se o seu PNG tiver outra proporção, atualize os
   números `60` e `168` para as dimensões reais do arquivo.

> O placeholder atual usa a assinatura **"BOXLIVING RESIDENCE"** (da referência
> enviada). O nome da marca nos textos do site continua **"Box Living Studios"**
> — ajuste em `src/config/site.ts` (`siteConfig.name`) se quiser unificar.

### Opção 2 — manter SVG

Substitua o conteúdo dos arquivos `.svg` existentes. Mantenha o `viewBox`
proporcional (~3.17:1, `330 x 104`) para não distorcer no cabeçalho/rodapé. Se
mudar a proporção, atualize `LOGO_ASPECT` em `src/components/layout/Logo.tsx`.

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

## Deploy na Vercel

1. Suba o projeto para um repositório Git (GitHub/GitLab/Bitbucket).
2. Em [vercel.com](https://vercel.com) → **Add New → Project** → importe o repositório.
3. A Vercel detecta Next.js automaticamente. Não é necessário configurar build.
4. **Environment Variables** (opcional):
   - `NEXT_PUBLIC_SITE_URL` — URL pública final (ex.: `https://boxlivingstudios.com.br`).
     Usada em metadata, sitemap e JSON-LD.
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
