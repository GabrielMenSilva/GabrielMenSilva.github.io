---
paths:
  - "**/_components/**/*.tsx"
  - "components/**/*.tsx"
  - "src/components/**/*.tsx"
---

# Formulários

Todo formulário usa o template padrão: **inputs shadcn/ui + React Hook Form + Zod**.
Referência obrigatória: https://ui.shadcn.com/docs/forms/react-hook-form

- O schema Zod é a fonte da verdade: `zodResolver(schema)` no client e o MESMO schema revalidando na Server Action.
- Tipo do form = `z.infer<typeof schema>`.
- Componente de formulário é Client Component (`"use client"`); a mutação é uma Server Action de `_actions/`.
- Mostre erros por campo (`FormMessage`), estado de envio (`isSubmitting` desabilita o botão) e feedback de sucesso/erro (toast).
- Mapeie `errors` retornados pela action de volta para os campos com `form.setError`.
- Acessibilidade: `Label` ligado ao input, mensagens de erro anunciáveis, foco no primeiro campo inválido.
