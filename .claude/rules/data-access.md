---
paths:
  - "**/_data-access/**"
  - "data-access/**"
  - "src/data-access/**"
---

# Data Access Layer (DAL)

- Roda SOMENTE no servidor. Adicione `import "server-only"` no topo para o build falhar se alguém importar num Client Component.
- Encapsula queries (principalmente as complexas ou reutilizáveis); componentes nunca falam com o banco direto.
- Verifica autenticação e permissão em cada função (`requireAuth()` + checagem de dono/papel).
- Retorna dados tipados e **DTOs**: só os campos que a UI precisa, nunca a linha crua com campos sensíveis.
- Lança erro claro quando o recurso não existe (ou use `notFound()` quando for rota).
- Otimize consultas (select só do necessário, índices, evitar N+1). Reutilize com `React.cache()` quando a mesma leitura ocorre várias vezes na mesma requisição.

```ts
import "server-only"
import { requireAuth } from "@/lib/session"

export async function getUserData() {
  const session = await requireAuth()

  const user = await db.query.users.findFirst({
    where: eq(users.id, session.user.id),
  })
  if (!user) throw new Error("Usuário não encontrado")

  return { id: user.id, name: user.name, email: user.email } // DTO, sem campos sensíveis
}
```
