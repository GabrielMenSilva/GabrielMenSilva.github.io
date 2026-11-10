'use strict'
// PostToolUse (Edit|Write|MultiEdit) — formata o arquivo com o Prettier DO PROJETO (sem baixar nada).
// Se o projeto não tiver Prettier instalado, não faz nada.
const fs = require('fs')
const path = require('path')
const { execFileSync } = require('child_process')
const { readInput } = require('./_lib')

const file = readInput().tool_input?.file_path
if (!file || !/\.(tsx?|jsx?|mjs|cjs|json|css|scss|md|mdx|html|ya?ml)$/i.test(file) || !fs.existsSync(file)) process.exit(0)

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd()
const candidates = [
  path.join(root, 'node_modules', 'prettier', 'bin', 'prettier.cjs'), // prettier 3
  path.join(root, 'node_modules', 'prettier', 'bin-prettier.js'), // prettier 2
]
const bin = candidates.find((c) => fs.existsSync(c))
if (!bin) process.exit(0)

try {
  execFileSync(process.execPath, [bin, '--write', '--log-level', 'silent', file], { cwd: root, stdio: 'ignore', timeout: 20000 })
} catch (_) {
  // arquivo ignorado pelo .prettierignore ou erro de sintaxe: segue sem ruído
}
process.exit(0)
