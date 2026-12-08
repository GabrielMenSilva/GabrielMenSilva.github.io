'use strict'
// PreToolUse (Edit|Write|MultiEdit|NotebookEdit) — impede edição de arquivos que não devem ser tocados à mão.
const fs = require('fs')
const { readInput, deny, ask, skipIfProjectHasOwn } = require('./_lib')

const input = readInput()
skipIfProjectHasOwn(__filename, input)

const file = String(input.tool_input?.file_path ?? input.tool_input?.notebook_path ?? '').replace(/\\/g, '/')
if (!file) process.exit(0)

const DENY = [
  [/(^|\/)\.env(\.(?!example$|sample$|template$)[^/]+)?$/, 'Arquivos .env guardam segredos. Edite à mão e documente a variável em .env.example.'],
  [/(^|\/)(package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?)$/, 'Lockfile é gerado pelo gerenciador de pacotes. Rode o install/add em vez de editar.'],
  [/(^|\/)\.git\//, 'Pasta .git é protegida.'],
  [/(^|\/)node_modules\//, 'node_modules não deve ser editado.'],
  [/(^|\/)\.(next|vercel|turbo)\//, 'Artefato de build/deploy não deve ser editado.'],
  [/\.(pem|key|p12|pfx)$/i, 'Arquivo de chave/certificado é protegido.'],
]
for (const [re, msg] of DENY) if (re.test(file)) deny(msg)

// Migration já existente é imutável: crie uma nova.
if (/(^|\/)supabase\/migrations\/[^/]+\.sql$/.test(file) && fs.existsSync(file)) {
  ask('Esta migration já existe. Migrations aplicadas não devem ser editadas — prefira criar uma nova.')
}

process.exit(0)
