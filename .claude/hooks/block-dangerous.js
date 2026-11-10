'use strict'
// PreToolUse (Bash) — bloqueia comandos destrutivos e pede confirmação nos arriscados.
// Hooks são "best effort": a rede de segurança real é permissions.deny no settings.json.
const { readInput, deny, ask } = require('./_lib')

const cmd = String(readInput().tool_input?.command ?? '')
if (!cmd) process.exit(0)

// rm recursivo apontando para raiz, home, diretório atual/pai ou curinga puro
const hasRecursiveRm = /\brm\b[^|;&\n]*\s(-[a-zA-Z]*[rR][a-zA-Z]*|--recursive)\b/.test(cmd)
const dangerousTarget = /\brm\b[^|;&\n]*\s(\/|~|~\/|\$HOME|\.|\.\.|\*|\.\/\*|\/\*)(\s|$)/.test(cmd)
if (hasRecursiveRm && dangerousTarget) {
  deny('rm recursivo em raiz/home/diretório atual bloqueado. Informe o caminho exato (ex.: rm -rf .next).')
}

const DENY = [
  [/\bgit\s+push\b[^|;&\n]*(\s--force(?!-with-lease)\b|\s-f\b)/, 'git push --force bloqueado. Use --force-with-lease, e nunca em main/master.'],
  [/\b(drop\s+(table|database|schema)|truncate\s+table)\b/i, 'DROP/TRUNCATE bloqueado. Crie uma migration revisada.'],
  [/\bdelete\s+from\s+\w+\s*(;|$)/i, 'DELETE sem WHERE bloqueado.'],
  [/\b(curl|wget)\b[^|\n]*\|\s*(sudo\s+)?(ba|z)?sh\b/, 'Executar script remoto via pipe (curl | sh) bloqueado.'],
  [/\bchmod\s+(-R\s+)?777\b/, 'chmod 777 bloqueado.'],
  [/(>|\btee\b)\s*\.env(\.[\w.]+)?(\s|$)/, 'Escrever em .env via shell bloqueado. Edite manualmente e mantenha .env.example.'],
]
for (const [re, msg] of DENY) if (re.test(cmd)) deny(msg)

const ASK = [
  [/\bgit\s+reset\s+--hard\b/, 'git reset --hard descarta alterações locais.'],
  [/\bgit\s+clean\b[^|;&\n]*\s-[a-zA-Z]*f/, 'git clean -f apaga arquivos não rastreados.'],
  [/\bgit\s+(checkout\s+--\s+\.|restore\s+\.)/, 'Isto descarta todas as alterações não commitadas.'],
  [/\bgit\s+commit\b[^|;&\n]*--no-verify/, 'Commit pulando hooks (--no-verify).'],
  [/\bsupabase\s+db\s+(reset|push)\b/, 'Operação de banco com Supabase CLI — confirme o ambiente.'],
  [/\bnpm\s+(publish|unpublish)\b/, 'Publicação no npm.'],
  [/\bvercel\b[^|;&\n]*--prod\b/, 'Deploy em produção na Vercel.'],
]
for (const [re, msg] of ASK) if (re.test(cmd)) ask(msg)

process.exit(0)
