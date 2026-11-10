'use strict'
// Utilitários compartilhados pelos hooks. Sem dependências externas.

const fs = require('fs')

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

module.exports = { readInput, emit, deny, ask }
