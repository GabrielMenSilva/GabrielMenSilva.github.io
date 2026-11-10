'use strict'
// OPCIONAL — UserPromptSubmit: bloqueia o envio de um prompt que contenha chave/token colado por engano.
// Ativar: ver optional/settings-snippets.json.
const { readInput, emit } = require('../_lib')

const prompt = String(readInput().prompt ?? '')

const PATTERNS = [
  [/sk-ant-[A-Za-z0-9_-]{20,}/, 'chave Anthropic'],
  [/sk-[A-Za-z0-9]{32,}/, 'chave estilo OpenAI'],
  [/gh[pousr]_[A-Za-z0-9]{30,}/, 'token do GitHub'],
  [/github_pat_[A-Za-z0-9_]{40,}/, 'token fine-grained do GitHub'],
  [/AKIA[0-9A-Z]{16}/, 'access key da AWS'],
  [/sk_(live|test)_[A-Za-z0-9]{20,}/, 'chave secreta do Stripe'],
  [/eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}/, 'JWT (ex.: service_role do Supabase)'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'chave privada'],
]

const hit = PATTERNS.find(([re]) => re.test(prompt))
if (hit) {
  emit({ decision: 'block', reason: `Prompt bloqueado: parece conter ${hit[1]}. Remova o segredo e use variável de ambiente.` })
}
process.exit(0)
