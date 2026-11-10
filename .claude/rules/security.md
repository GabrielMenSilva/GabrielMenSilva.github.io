# Segurança (vale para todo o projeto)

- Segredos só em `.env.local` / variáveis do provedor. Nunca no código, nunca em `NEXT_PUBLIC_*`, nunca no client.
- Toda entrada externa (formulário, query string, body, webhook) é validada com Zod no servidor. Sanitize para evitar XSS e SQL injection; use queries parametrizadas/ORM, nunca concatene SQL.
- Autenticação e autorização são verificadas em TODA Server Action e em TODA função de `_data-access` — não confie só em esconder a UI.
- Autenticação via Supabase Auth; cookies seguros (`httpOnly`, `secure`, `sameSite`). Server Actions já têm proteção CSRF do Next; em Route Handlers valide origem/token.
- Não retorne dados sensíveis (hash de senha, tokens, campos internos) para o client: devolva DTOs com os campos necessários.
- Erros: log detalhado no servidor (Sentry se houver), mensagem genérica para o usuário.
- Antes de adicionar dependência nova, pergunte: é mantida, popular e realmente necessária?
