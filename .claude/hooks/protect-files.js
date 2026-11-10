'use strict'
// PreToolUse (Edit|Write|MultiEdit) — impede edição de arquivos que não devem ser tocados à mão.
const fs = require('fs')
const { readInput, deny, ask } = require('./_lib')

const file = String(readInput().tool_input?.file_path ?? '').replace(/\\/g, '/')
if (!file) process.exit(0)

const DENY = [
  [/(^|\/)\.env(\.(?!example$|sample$|template$)[^/]+)?$/, 'Arquivos .env guardam segredos. Edite à mão e documente a variável em .env.example.'],
  [/(^|\/)(package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?)$/, 'Lockfile é gerado pelo gerenciador de pacotes. Rode o install/add em vez de editar.'],
  [/(^|\/)\.git\//, 'Pasta .git é protegida.'],
  [/(^|\/)node_modules\//, 'node_modules não deve ser editado.'],
  [/(^|\/)\.next\//, '.next é artefato de build.'],
]
for (const [re, msg] of DENY) if (re.test(file)) deny(msg)

// Migration já existente é imutável: crie uma nova.
if (/(^|\/)supabase\/migrations\/[^/]+\.sql$/.test(file) && fs.existsSync(file)) {
  ask('Esta migration já existe. Migrations aplicadas não devem ser editadas — prefira criar uma nova.')
}

process.exit(0)
