'use strict'
// SessionStart — injeta contexto no início da sessão (data, branch, último commit, alterações pendentes)
// e avisa quando existe versão mais nova do claude-base.
const fs = require('fs')
const os = require('os')
const path = require('path')
const { execSync } = require('child_process')
const { readInput, projectDir } = require('./_lib')

const root = projectDir(readInput())
const run = (cmd) => {
  try {
    return execSync(cmd, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
  } catch (_) {
    return ''
  }
}
const readJson = (p) => {
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'))
  } catch (_) {
    return null
  }
}

const dia = new Date().toLocaleString('pt-BR')
const branch = run('git rev-parse --abbrev-ref HEAD') || 'desconhecido'
const commit = run('git log -1 --pretty=format:"%h %s"') || 'sem commits'
const pendentes = run('git status --porcelain').split('\n').filter(Boolean).length

const linhas = [
  `Sessão iniciada em: ${dia}`,
  `Branch: ${branch}`,
  `Último commit: ${commit}`,
  `Arquivos com alterações não commitadas: ${pendentes}`,
]

if (fs.existsSync(path.join(root, '.env.example')) && !fs.existsSync(path.join(root, '.env.local'))) {
  linhas.push('Aviso: .env.local não existe (copie de .env.example).')
}

// Base desatualizada?
try {
  const basePath = fs.readFileSync(path.join(process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude'), 'claude-base-path.txt'), 'utf8').trim()
  const latest = readJson(path.join(basePath, 'catalog', 'catalog.json'))?.version
  const installed = readJson(path.join(root, '.claude', 'base-manifest.json'))?.baseVersion
  if (latest && installed && latest > installed) {
    linhas.push(`Aviso: este projeto usa o claude-base ${installed}; existe a ${latest}. Sugira ao usuário rodar /atualizar-base.`)
  }
} catch (_) {}

console.log(
  JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'SessionStart',
      additionalContext: linhas.join('\n'),
    },
  })
)
