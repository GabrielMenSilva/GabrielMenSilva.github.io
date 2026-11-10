'use strict'
// Stop — "quality gate" de fim de resposta.
//  1) Se há alterações no git: roda type-check e lint (scripts do package.json). Se falhar, devolve os erros ao Claude.
//  2) Se passou: pede a revisão final ("Revise o que foi feito...") UMA vez por estado do código.
//  3) Sem alterações, ou mesmo estado já revisado → deixa o Claude encerrar.
// Desligar: CLAUDE_STOP_HOOK=off   |   pular checks (só revisão): CLAUDE_SKIP_CHECKS=1
const fs = require('fs')
const os = require('os')
const path = require('path')
const crypto = require('crypto')
const { execSync, spawnSync } = require('child_process')
const { readInput, emit } = require('./_lib')

const input = readInput()
if (input.stop_hook_active) process.exit(0) // evita loop infinito
if (process.env.CLAUDE_STOP_HOOK === 'off') process.exit(0)

const cwd = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd()
const sh = (cmd) => {
  try {
    return execSync(cmd, { cwd, stdio: ['ignore', 'pipe', 'ignore'], encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 })
  } catch (_) {
    return null
  }
}

const status = sh('git status --porcelain')
if (!status || !status.trim()) process.exit(0) // nada mudou → nada a revisar

const fingerprint = crypto.createHash('sha1').update(status + (sh('git diff HEAD') ?? '')).digest('hex')
const stateFile = path.join(os.tmpdir(), `claude-stop-${input.session_id || 'sessao'}.txt`)
if (fs.existsSync(stateFile) && fs.readFileSync(stateFile, 'utf8') === fingerprint) process.exit(0)

// ── 1) checks ──
const failures = []
if (process.env.CLAUDE_SKIP_CHECKS !== '1') {
  let scripts = {}
  try {
    scripts = JSON.parse(fs.readFileSync(path.join(cwd, 'package.json'), 'utf8')).scripts || {}
  } catch (_) {}

  const checks = [scripts['type-check'] ? 'type-check' : scripts.typecheck ? 'typecheck' : null, scripts.lint ? 'lint' : null].filter(Boolean)

  for (const name of checks) {
    const res = spawnSync('npm', ['run', name, '--silent'], { cwd, encoding: 'utf8', timeout: 90000, shell: process.platform === 'win32' })
    if (res.status !== 0) {
      const tail = `${res.stdout || ''}\n${res.stderr || ''}`.trim().split('\n').slice(-40).join('\n')
      failures.push(`### npm run ${name}\n\`\`\`\n${tail}\n\`\`\``)
    }
  }
}

if (failures.length) {
  emit({ decision: 'block', reason: `Os checks falharam. Corrija antes de finalizar:\n\n${failures.join('\n\n')}` })
  process.exit(0)
}

// ── 2) revisão final (uma vez por estado) ──
try {
  fs.writeFileSync(stateFile, fingerprint)
} catch (_) {}

emit({ decision: 'block', reason: 'Revise o que foi feito e confirme se tudo está correto antes de finalizar.' })
process.exit(0)
