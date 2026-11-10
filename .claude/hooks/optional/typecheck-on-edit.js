'use strict'
// OPCIONAL — PostToolUse (Edit|Write): roda tsc após cada edição em .ts/.tsx e devolve os erros ao Claude.
// Mais lento que o gate do Stop (roda a cada edição). Use em projetos pequenos ou quando o Claude erra tipos com frequência.
// Ativar: ver optional/settings-snippets.json. Para mover: copie para .claude/hooks/.
const fs = require('fs')
const path = require('path')
const { spawnSync } = require('child_process')
const { readInput, emit } = require('../_lib')

const file = String(readInput().tool_input?.file_path ?? '')
if (!/\.tsx?$/.test(file)) process.exit(0)

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd()
const tsc = path.join(root, 'node_modules', 'typescript', 'bin', 'tsc')
if (!fs.existsSync(tsc)) process.exit(0)

const res = spawnSync(process.execPath, [tsc, '--noEmit', '--pretty', 'false'], { cwd: root, encoding: 'utf8', timeout: 60000 })
if (res.status === 0) process.exit(0)

const errors = (res.stdout || res.stderr || '').trim().split('\n').slice(0, 30).join('\n')
emit({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: `Erros de tipo encontrados após a edição de ${file}:\n${errors}` } })
