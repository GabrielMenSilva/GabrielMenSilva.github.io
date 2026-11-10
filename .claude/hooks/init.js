'use strict'
// SessionStart — injeta contexto no início da sessão (data, branch, último commit, alterações pendentes).
const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

const run = (cmd) => {
  try {
    return execSync(cmd, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
  } catch (_) {
    return ''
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

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd()
if (fs.existsSync(path.join(root, '.env.example')) && !fs.existsSync(path.join(root, '.env.local'))) {
  linhas.push('Aviso: .env.local não existe (copie de .env.example).')
}

console.log(
  JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'SessionStart',
      additionalContext: linhas.join('\n'),
    },
  })
)
