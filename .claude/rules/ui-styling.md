---
paths:
  - "**/*.{tsx,css}"
---

# UI, estilo e performance

## Componentes e estilo
- Use shadcn/ui para componentes consistentes e acessíveis; primitivos Radix para o que for customizado. Monte componentes por composição.
- Estilo só com TailwindCSS (ou CSS modular). Nada de `style={{}}` inline.
- Novos design tokens (cor, espaçamento, fonte) entram no tema do Tailwind ANTES de serem usados.
- Para telas novas ou redesign, use as skills `frontend-design` / `ui-ux-pro-max` e revise com `web-design-guidelines`.

## Acessibilidade
- HTML semântico, `alt` em imagens, foco visível, navegação por teclado, contraste AA.

## Performance
- Server Components por padrão (menos JS no client).
- `next/image` e `next/font`. Imagens externas exigem `remotePatterns` em `next.config.ts`.
- `dynamic()` em componentes grandes ou abaixo da dobra para reduzir o bundle e melhorar o TTI.
- Rode Lighthouse / Web Vitals antes de releases; acompanhe LCP, INP e CLS.
