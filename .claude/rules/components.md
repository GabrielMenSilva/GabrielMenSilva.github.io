---
paths:
  - "**/_components/**"
  - "components/**"
  - "src/components/**"
---

# Componentes

## Onde colocar
1. **Antes de criar, verifique** se já existe `_components/` na rota em que está trabalhando.
2. Usado só nesta rota → `app/<rota>/_components/`.
3. Reutilizado em várias rotas/módulos → `components/` (global). Só mova para o global quando tiver certeza do reuso amplo; na dúvida, PERGUNTE antes.
4. Primitivos shadcn ficam em `components/ui/`.
5. Prefira colocar o componente perto de onde é usado. Depois de mover algo, revise os imports.
6. A pasta de componentes de rota se chama SEMPRE `_components` (com underscore).

## Server vs Client
- Padrão: Server Component (sem `"use client"`).
- `"use client"` apenas se for estritamente necessário: estado, efeitos, event handlers, APIs do browser, libs client-only.
- Na dúvida, comece como Server e refatore para Client só se precisar. Mantenha o limite client o mais baixo possível na árvore.

## Design
- Pequenos e com uma responsabilidade. Nada de componente monolítico.
- UI presentacional (só renderiza); estado/dados em containers ou hooks customizados.
- Sem chamada de API, banco ou regra de negócio dentro do componente: use hooks (React Query/SWR/custom) ou Server Actions.
- Evite prop drilling: composição, context ou hooks.
- Nomes descritivos; componente principal da rota em `content.tsx`.
