---
paths:
  - "**/_actions/**"
  - "actions/**"
  - "src/actions/**"
---

# Server Actions

- Primeira linha do arquivo: `"use server"`.
- Sempre, nesta ordem: **autenticar → validar com Zod → executar → retornar resultado tipado**.
- Nunca retornar dados sensíveis. Tratar erros com `try/catch` e mensagem genérica ao usuário.
- Cache: após mutar, use `updateTag(tag)` (invalidação imediata) ou `revalidateTag(tag, 'max')` / `revalidatePath(path)`.
- Exporte os tipos `Input` e `Result` ao lado da action.
- Zod 4: use `z.flattenError(err).fieldErrors` (o método `.flatten()` está depreciado).
- Para formulários com estado de envio, combine com `useActionState` (React 19) ou com o `handleSubmit` do React Hook Form.

```ts
"use server"

import { z } from "zod"
import { requireAuth } from "@/lib/session"

const schema = z.object({ field: z.string().min(3) })

export type UpdateInput = z.infer<typeof schema>
export type UpdateResult = {
  success: boolean
  message?: string
  errors?: Record<string, string[]>
}

export async function updateAction(input: UpdateInput): Promise<UpdateResult> {
  try {
    const session = await requireAuth()

    const validation = schema.safeParse(input)
    if (!validation.success) {
      return { success: false, errors: z.flattenError(validation.error).fieldErrors }
    }

    // operação no banco (via _data-access ou ORM), usando session.user.id

    return { success: true, message: "Atualizado com sucesso!" }
  } catch (err) {
    return { success: false, message: "Erro ao processar" }
  }
}
```
