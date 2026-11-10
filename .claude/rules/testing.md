---
paths:
  - "**/*.{test,spec}.{ts,tsx}"
  - "**/__tests__/**"
---

# Testes

- Jest + React Testing Library para testes unitários e de integração.
- Cobertura alta nos componentes e serviços críticos (auth, pagamentos, mutações). Não persiga 100% em UI trivial.
- Teste comportamento visível ao usuário (`getByRole`, `getByLabelText`), não detalhes de implementação.
- Server Actions e `_data-access`: teste a validação Zod, a checagem de autorização e o formato do retorno.
- Rode um teste por vez durante o desenvolvimento: `npm run test -- NomeDoArquivo`.
- Um teste novo deve falhar sem a mudança que ele cobre.
