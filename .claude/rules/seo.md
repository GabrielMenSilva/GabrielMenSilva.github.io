---
paths:
  - "app/**/{page,layout}.tsx"
  - "src/app/**/{page,layout}.tsx"
  - "app/{sitemap,robots,manifest}.ts"
  - "src/app/{sitemap,robots,manifest}.ts"
  - "app/**/{opengraph-image,twitter-image,icon}.tsx"
  - "src/app/**/{opengraph-image,twitter-image,icon}.tsx"
---

# SEO e metadados (páginas públicas)

## Metadata API (nunca `<head>` manual)
- `app/layout.tsx` define `metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!)`, `title: { default, template: "%s | Marca" }`, `description`, `openGraph` e `twitter` padrão, e `lang="pt-BR"` no `<html>`.
- Toda página pública exporta `metadata` ou `generateMetadata` com `title` (até ~60 caracteres) e `description` (até ~155) **únicos**.
- `alternates.canonical` em páginas com parâmetros/paginação ou conteúdo duplicado.
- Páginas privadas (dashboard, conta, checkout): `robots: { index: false, follow: false }`.

## Arquivos especiais
- `app/sitemap.ts` (todas as rotas públicas, incluindo as dinâmicas) e `app/robots.ts` (aponta o sitemap, bloqueia rotas privadas).
- `app/opengraph-image.tsx` (ou imagem 1200×630) para compartilhamento; `icon` / `apple-icon` na raiz de `app/`.
- `app/not-found.tsx` útil (links de volta), não uma página vazia.

## Conteúdo e estrutura
- Um `<h1>` por página, hierarquia de headings sem pular nível, HTML semântico (`header`, `nav`, `main`, `article`, `footer`).
- Links internos com `next/link` e texto descritivo (nada de "clique aqui").
- Imagens com `next/image`, `alt` descritivo, `priority` só na imagem LCP (hero).
- Dados estruturados JSON-LD quando fizer sentido (Organization, LocalBusiness, Product, FAQ, Article): `<script type="application/ld+json">` com `JSON.stringify` no Server Component.

## Performance = SEO
- Core Web Vitals alvo: LCP < 2,5 s · INP < 200 ms · CLS < 0,1.
- Fontes com `next/font` (sem layout shift); reserve espaço de imagens/embeds; scripts de terceiros com `next/script` (`lazyOnload` quando possível).
- Antes de publicar: rode o agente `auditor-site` (Lighthouse + a11y + SEO).
