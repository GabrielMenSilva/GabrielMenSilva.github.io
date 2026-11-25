# Projeto: Portfolio Gabriel Men

<!-- Preencha o que estiver entre [colchetes] e apague seções que não se aplicam.
     Mantenha este arquivo curto (< 200 linhas). Regra que só vale para uma pasta/tipo de arquivo
     vive em .claude/rules/ (carrega só quando o Claude mexe naquele caminho). -->

## Sobre
Portfólio profissional de Gabriel Men Silva (estudante de SI na PUC-PR) para recrutadores, em pt-BR e inglês.

## Tech Stack
- Next.js 16 (App Router), React 19, TypeScript strict
- TailwindCSS 4 + shadcn/ui (Radix), lucide-react
- Zod (schema do conteúdo em `content/schema.ts`)
- **Export estático** (`output: 'export'`) publicado no **GitHub Pages** via GitHub Actions
- Sem backend: sem Server Actions, Route Handlers dinâmicos, proxy, cookies ou banco
- Server Component First

## Commands
- `npm run dev` — servidor local (porta 3000)
- `npm run build` — export estático em `out/`; em seguida roda `verify:export` (lista o que ficou escondido e bloqueia `[PREENCHER]` visível, contato incompleto e link para currículo inexistente)
- `npm run preview` — serve `out/` localmente
- `npm run type-check` — `next typegen && tsc --noEmit`
- `npm run lint` · `npm run format`
- `npm run test -- NomeDoArquivo` — Jest + RTL, um arquivo por vez durante o desenvolvimento
- `npm run generate:land-mask` — regera `lib/globe/land-mask-data.ts` (Natural Earth via world-atlas)

## Architecture
- `app/[lang]/` (root layout por idioma, `generateStaticParams` → `/pt/`, `/en/`); `app/(root)/` redireciona `/` → `/pt/`; `app/global-not-found.tsx` = 404
- Página única: `app/[lang]/page.tsx` → `_components/content.tsx` compõe as seções
- Conteúdo separado do layout: `content/pt.ts` (fonte), `content/en.ts` (tradução), `content/profile.ts`, `content/technologies.ts`; validado no build por `content/index.ts`
- Pendências de conteúdo: marcador `[PREENCHER: ...]` (destacado na UI por `FillText`)
- Arquivos de `public/` referenciados por string precisam de `withBasePath()` (`lib/paths.ts`); `next/link` aplica o basePath sozinho
- Server Components por padrão — `'use client'` só com estado, efeitos, eventos ou APIs do browser
- Compartilhado: `components/ui/` (shadcn), `components/` (features reutilizadas), `hooks/`, `services/`, `lib/` (clients, helpers), `types/`
- Componente usado em uma rota só → `_components/` da rota. Na dúvida, pergunte antes de colocá-lo no global

## Code Style
- NUNCA `any` explícito — `unknown` + type guard
- ES modules, sem `require()`
- Tailwind apenas — sem CSS inline, sem styled-components
- Novos design tokens entram no tema do Tailwind antes de serem usados
- Arquivos em kebab-case, componentes em PascalCase
- Handlers `handleX`, booleanos `isX/hasX/canX`, hooks `useX`

## Environment Variables
- Site sem segredos. Só `NEXT_PUBLIC_BASE_PATH` e `NEXT_PUBLIC_SITE_URL` (definidas pelo workflow de deploy)
- No Git Bash do Windows, exporte `MSYS_NO_PATHCONV=1` antes de testar com basePath (senão `/repo` vira caminho do Windows)

## Workflow
- ALWAYS rodar `npm run type-check && npm run lint` ao fim de uma série de mudanças
- Branches: `feat/`, `fix/`, `chore/` + descrição em kebab-case
- Commits em inglês, imperativo: "add OAuth callback handler"
- Antes de construir algo grande ou ambíguo: `/grill-me` ou a skill `brainstorming`
- Antes de usar API de lib que você não domina na versão instalada: consulte o MCP `context7`
- Respostas e explicações em português; código, commits e nomes em inglês

## Common Gotchas (Next.js 16)
- `middleware.ts` foi renomeado para `proxy.ts` (função `proxy`), na raiz (ou `src/`), nunca dentro de `app/`
- `params`, `searchParams`, `cookies()` e `headers()` são assíncronos: sempre `await`
- Export estático: `redirect()` não gera meta refresh no HTML; use `<meta httpEquiv="refresh">` (ver `app/(root)/page.tsx`)
- `images.unoptimized`: otimize as imagens antes de colocá-las em `public/` (WebP no tamanho de exibição)
- `LayoutProps`/`PageProps` são globais gerados por `next typegen`
