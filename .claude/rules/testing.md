---
paths:
  - "**/*.{test,spec}.{ts,tsx}"
  - "**/__tests__/**"
  - "e2e/**"
---

# Testes

- Use o runner que o projeto já tem (Jest ou Vitest) + React Testing Library para unitários e integração. Projeto novo: Vitest.
- Fluxos críticos de ponta a ponta (login, checkout, formulário de contato): Playwright em `e2e/`.
- Async Server Components não são testáveis com RTL: cubra-os com E2E.
- Cobertura alta nos componentes e serviços críticos (auth, pagamentos, mutações). Não persiga 100% em UI trivial.
- Teste comportamento visível ao usuário (`getByRole`, `getByLabelText`), não detalhes de implementação.
- Server Actions e `_data-access`: teste a validação Zod, a checagem de autorização e o formato do retorno.
- Rode um teste por vez durante o desenvolvimento: `npm run test -- NomeDoArquivo`.
- Um teste novo deve falhar sem a mudança que ele cobre.
