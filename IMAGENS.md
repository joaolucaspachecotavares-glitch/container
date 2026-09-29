# Guia de imagens — Box Living Studios

Este documento explica **onde salvar** as fotos reais e **onde editar** legendas,
categorias e textos. Nenhuma imagem fica "chumbada" dentro dos componentes: tudo
passa por arquivos de dados tipados.

---

## 1. Onde salvar cada foto

Todas as imagens ficam em `public/images/`, organizadas por pasta:

| Pasta | Conteúdo | Usado em |
|---|---|---|
| `public/images/brand/` | Logo da marca | Cabeçalho e rodapé |
| `public/images/containers/` | Fotos dos studios / obra (hero, fachadas, interiores, processo) | Hero, Conceito, Galeria, Tour, Processo |
| `public/images/studios/` | Foto de capa de cada unidade | Cards da seção "Studios disponíveis" |
| `public/images/location/` | Foto da região / entorno | Seção "Localização" |

> Se um arquivo não existir, o site mostra um **placeholder elegante** com o nome
> esperado do arquivo. O layout nunca quebra — mas troque por fotos reais antes de publicar.

---

## 2. Formatos e tamanhos recomendados

- **Formato:** `.webp` (preferido) ou `.avif`. Evite PNG/JPG pesados.
- **Compressão:** qualidade 75–82 costuma ser o ponto ideal para web.
- **Largura:**
  - Imagem de destaque (hero): **1600–2200 px** de largura.
  - Galeria e cards: **1000–1600 px** de largura.
- **Proporção (aspect ratio):**

| Arquivo | Proporção |
|---|---|
| `containers/hero-container.webp` | 16:10 |
| `containers/fachada-01.webp` | 4:3 |
| `containers/fachada-02.webp` | 4:3 |
| `containers/interior-01.webp` | 4:3 |
| `containers/cozinha-01.webp` | 4:3 |
| `containers/quarto-01.webp` | 4:3 |
| `containers/banheiro-01.webp` | 4:3 |
| `containers/area-comum-01.webp` | 4:3 |
| `containers/processo-01.webp` | 4:3 |
| `containers/processo-antes.webp` / `processo-durante.webp` / `processo-depois.webp` | 4:3 |
| `studios/studio-compacto.webp` (e demais unidades) | 4:3 |
| `location/regiao-01.webp` | 4:3 |

As fotos são exibidas com `object-cover`, então pequenas variações de proporção
são toleradas — mas manter a proporção recomendada evita cortes indesejados.

---

## 3. Como trocar uma foto

**Opção A — manter o nome do arquivo (mais simples):**
salve a nova foto com exatamente o mesmo nome, na mesma pasta. Nada mais a fazer.

**Opção B — usar outro nome:**
edite o campo `src` no arquivo de dados correspondente (ver abaixo).

---

## 4. Onde editar legendas, `alt` e categorias

### Galeria — `src/data/gallery.ts`
Cada item tem:
- `src` — caminho do arquivo em `public/`
- `alt` — **obrigatório**, descrição objetiva da foto (acessibilidade + SEO)
- `caption` — legenda opcional exibida no lightbox
- `category` — uma das chaves de `GALLERY_CATEGORIES`
  (`fachadas`, `interiores`, `cozinha`, `quarto`, `banheiro`, `areas-comuns`, `processo`)

### Studios — `src/data/studios.ts`
Cada unidade tem `image` e `imageAlt`, além de metragem, capacidade, itens
inclusos, status e preço.

### Tour visual — `src/data/interior-tour.ts`
Blocos alternados imagem + texto. Campos `image` e `imageAlt`.

### Processo (antes/depois) — `src/data/process.ts`
Três etapas com `image` e `imageAlt`.

### Localização — `src/config/site.ts` → `location.image`

### Hero e Conceito
Os caminhos estão diretamente em `src/components/sections/Hero.tsx` e
`Concept.tsx` (`hero-container.webp` e `conceito-vista-geral.webp`). Basta substituir os
arquivos em `public/images/containers/` mantendo o nome.

---

## 5. Logo

Arquivo atual: `public/images/brand/box-living-logo-studios.png` (logo oficial).
A versão clara do rodapé é gerada por filtro CSS, sem arquivo separado.

Para usar o logo oficial: veja a seção **"Trocar o logo"** no `README.md`.
