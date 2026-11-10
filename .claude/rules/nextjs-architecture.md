---
paths:
  - "app/**"
  - "src/app/**"
---

# Estrutura de páginas (Next.js App Router)

Cada rota segue este padrão. Pastas com `_` são privadas e não geram rota.

```
app/nome-da-pagina/
├── page.tsx            # Server Component — ponto de entrada
├── _components/        # UI específica desta rota (content.tsx = componente principal)
├── _actions/           # Server Actions ("use server") — modificam dados
└── _data-access/       # Data Access Layer — leem dados, só no servidor
```

## page.tsx
- SEMPRE Server Component. Sem hooks, sem event handlers.
- Busca os dados iniciais via `_data-access`, valida autenticação/autorização e passa tudo por props para o componente client.
- `params` e `searchParams` são assíncronos no Next 16: `const { id } = await params`.

## Fluxo de dados
1. `page.tsx` (server) busca dados com `_data-access` e valida sessão.
2. `_components/content.tsx` (client, se precisar de interatividade) recebe por props e renderiza.
3. O usuário interage → chama uma Server Action de `_actions/`.
4. A action valida (Zod), verifica auth, grava no banco e retorna resultado tipado.
5. O client atualiza a UI (toast, erros de formulário).

## Quando criar cada pasta
- `_components/`: sempre que a página tiver UI própria.
- `_actions/`: quando a página modifica dados (criar/atualizar/deletar) ou tem lógica de negócio com validação.
- `_data-access/`: quando a página busca dados do banco, ou a query é complexa/reutilizável.

## Geral
- Lógica de negócio fora dos componentes. Server Components por padrão; use parâmetros de URL para estado de servidor (filtros, paginação).
- Use `dynamic()`/lazy loading em componentes pesados para melhorar o TTI.
- Rotas agrupadas em `(grupo)/` quando compartilham layout.
- Erros e carregamento: `error.tsx`, `loading.tsx` e fallbacks gentis.
