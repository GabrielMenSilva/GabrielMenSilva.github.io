'use strict'
// Utilitários compartilhados pelos hooks. Sem dependências externas.
// Os mesmos arquivos rodam em dois lugares:
//   - no projeto   (.claude/hooks/)                → instalados por `install.js <pasta>`
//   - globalmente  (~/.claude/hooks/claude-base/)  → instalados por `install.js --global`
// Quando o projeto já tem a própria cópia do hook, a cópia global sai sem fazer nada (evita rodar 2x).

const fs = require('fs')
const path = require('path')

/** Lê o JSON do evento enviado pelo Claude Code via stdin. Nunca lança erro. */
function readInput() {
  try {
    const raw = fs.readFileSync(0, 'utf8')
    return raw.trim() ? JSON.parse(raw) : {}
  } catch (_) {
    return {}
  }
}

function emit(obj) {
  process.stdout.write(JSON.stringify(obj))
}

/** PreToolUse: bloqueia a chamada e explica o motivo ao Claude. */
function deny(reason) {
  emit({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason } })
  process.exit(0)
}

/** PreToolUse: pede confirmação ao usuário. */
function ask(reason) {
  emit({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'ask', permissionDecisionReason: reason } })
  process.exit(0)
}

/** Raiz do projeto da sessão. */
function projectDir(input = {}) {
  return process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd()
}

/**
 * Se este script é a cópia GLOBAL e o projeto tem a própria cópia do mesmo hook,
 * sai em silêncio: a do projeto já vai rodar.
 */
function skipIfProjectHasOwn(scriptFile, input = {}) {
  const own = path.join(projectDir(input), '.claude', 'hooks', path.basename(scriptFile))
  const same = path.resolve(own).toLowerCase() === path.resolve(scriptFile).toLowerCase()
  if (!same && fs.existsSync(own)) process.exit(0)
}

module.exports = { readInput, emit, deny, ask, projectDir, skipIfProjectHasOwn }
