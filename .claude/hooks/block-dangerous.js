'use strict'
// PreToolUse (Bash|PowerShell) — bloqueia comandos destrutivos e pede confirmação nos arriscados.
// Hooks são "best effort": a rede de segurança real é permissions.deny no settings.json.
const { readInput, deny, ask, skipIfProjectHasOwn } = require('./_lib')

const input = readInput()
skipIfProjectHasOwn(__filename, input)

const cmd = String(input.tool_input?.command ?? '')
if (!cmd) process.exit(0)

// ── rm / Remove-Item recursivo apontando para raiz, home, diretório atual/pai ou curinga puro ──
const TARGET = String.raw`(\/|~|~\/|\$HOME|\$env:USERPROFILE|\.|\.\.|\*|\.\/\*|\/\*|[A-Za-z]:\\?|[A-Za-z]:\/?)`
const hasRecursiveRm = /\brm\b[^|;&\n]*\s(-[a-zA-Z]*[rR][a-zA-Z]*|--recursive)\b/.test(cmd)
const rmDangerous = new RegExp(String.raw`\brm\b[^|;&\n]*\s${TARGET}(\s|$)`).test(cmd)
if (hasRecursiveRm && rmDangerous) {
  deny('rm recursivo em raiz/home/diretório atual bloqueado. Informe o caminho exato (ex.: rm -rf .next).')
}

const psRemove = /\b(Remove-Item|ri|rmdir|rd|del|erase)\b[^|;&\n]*(-Recurse|\s\/s\b)/i.test(cmd)
const psDangerous = new RegExp(String.raw`\b(Remove-Item|ri|rmdir|rd|del|erase)\b[^|;&\n]*\s(-Path\s+|-LiteralPath\s+)?['"]?${TARGET}['"]?(\s|$)`, 'i').test(cmd)
if (psRemove && psDangerous) {
  deny('Remoção recursiva em raiz/home/diretório atual bloqueada. Informe o caminho exato (ex.: Remove-Item -Recurse .next).')
}

const DENY = [
  [/\bgit\s+push\b[^|;&\n]*(\s--force(?!-with-lease)\b|\s-f\b)/, 'git push --force bloqueado. Use --force-with-lease, e nunca em main/master.'],
  [/\b(drop\s+(table|database|schema)|truncate\s+table)\b/i, 'DROP/TRUNCATE bloqueado. Crie uma migration revisada.'],
  [/\bdelete\s+from\s+\w+\s*(;|$)/i, 'DELETE sem WHERE bloqueado.'],
  [/\b(curl|wget)\b[^|\n]*\|\s*(sudo\s+)?(ba|z)?sh\b/, 'Executar script remoto via pipe (curl | sh) bloqueado.'],
  [/\b(iwr|irm|Invoke-WebRequest|Invoke-RestMethod)\b[^|\n]*\|\s*(iex|Invoke-Expression)\b/i, 'Executar script remoto via pipe (irm | iex) bloqueado.'],
  [/\bchmod\s+(-R\s+)?777\b/, 'chmod 777 bloqueado.'],
  [/(>|\btee\b|\bSet-Content\b|\bAdd-Content\b|\bOut-File\b)\s*(-Path\s+)?['"]?\.env(\.[\w.]+)?['"]?(\s|$)/i, 'Escrever em .env via shell bloqueado. Edite manualmente e mantenha .env.example.'],
  [/\b(Format-Volume|Clear-Disk|diskpart|mkfs(\.\w+)?)\b/i, 'Formatação de disco bloqueada.'],
  [/\b(Set-ExecutionPolicy)\b[^|;&\n]*\b(Unrestricted|Bypass)\b[^|;&\n]*-Scope\s+(LocalMachine|CurrentUser)/i, 'Alterar a ExecutionPolicy do sistema bloqueado.'],
]
for (const [re, msg] of DENY) if (re.test(cmd)) deny(msg)

const ASK = [
  [/\bgit\s+reset\s+--hard\b/, 'git reset --hard descarta alterações locais.'],
  [/\bgit\s+clean\b[^|;&\n]*\s-[a-zA-Z]*f/, 'git clean -f apaga arquivos não rastreados.'],
  [/\bgit\s+(checkout\s+--\s+\.|restore\s+\.)/, 'Isto descarta todas as alterações não commitadas.'],
  [/\bgit\s+commit\b[^|;&\n]*--no-verify/, 'Commit pulando hooks (--no-verify).'],
  [/\bgit\s+push\b[^|;&\n]*\b(main|master)\b/, 'Push direto em main/master.'],
  [/\bgit\s+branch\s+-D\b/, 'git branch -D apaga a branch mesmo sem merge.'],
  [/\bsupabase\s+db\s+(reset|push)\b/, 'Operação de banco com Supabase CLI — confirme o ambiente.'],
  [/\bnpm\s+(publish|unpublish)\b/, 'Publicação no npm.'],
  [/\bvercel\b[^|;&\n]*--prod\b/, 'Deploy em produção na Vercel.'],
  [/\bwrangler\s+(deploy|publish)\b/, 'Deploy na Cloudflare.'],
]
for (const [re, msg] of ASK) if (re.test(cmd)) ask(msg)

process.exit(0)
