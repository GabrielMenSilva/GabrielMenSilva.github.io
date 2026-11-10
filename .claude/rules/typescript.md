---
paths:
  - "**/*.{ts,tsx}"
---

# TypeScript, nomenclatura e código limpo

## Tipos
- TypeScript estrito. Tipar props, estado, retornos de funções e respostas de API/Server Actions.
- NUNCA `any` explícito: use `unknown` + type guard.
- Derive tipos dos schemas Zod (`z.infer<typeof schema>`); não duplique o tipo à mão.

## Nomes
- Event handlers com prefixo `handle`: `handleClick`, `handleSubmit`.
- Booleanos com verbo: `isLoading`, `hasError`, `canSubmit`.
- Hooks customizados com prefixo `use`: `useAuth`, `useForm`.
- Palavras completas em vez de abreviações. Exceções aceitas: `err`, `req`, `res`, `props`, `ref`.
- Arquivos em kebab-case; componentes em PascalCase.

## Estilo
- Componentes funcionais + hooks; sem classes.
- ES modules (`import/export`), sem `require()`.
- Sem magic numbers: extraia constantes nomeadas.
- Funções pequenas, uma responsabilidade (SOLID onde fizer sentido). Sem componentes monolíticos.
- Documente props de componentes e funções públicas com JSDoc/comentários TypeScript.
- Mantenha o README de cada módulo/lib atualizado quando mudar o comportamento dele.
