/**
 * Verificação do export estático (roda sozinho depois de `npm run build`, via "postbuild").
 *
 * Lista no log tudo o que ficou escondido do site publicado por falta de conteúdo e
 * BLOQUEIA o deploy (sai com código 1) quando falta o essencial:
 *   1. nenhum "[PREENCHER" em nenhum arquivo de texto de out/ (HTML, payload RSC, JS, JSON...);
 *   2. o contato de cada idioma está completo (mailto, LinkedIn e GitHub);
 *   3. nenhum link aponta para um currículo que não existe.
 *
 * Os dicionários (.ts) são importados direto pelo Node com remoção de tipos
 * (só têm `import type`), sem compilar nada.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { extname, join, relative } from "node:path";

const ROOT = process.cwd();
const OUT_DIR = join(ROOT, "out");
const MARKER = "[PREENCHER";
const MARKER_PATTERN = /\[PREENCHER:[^\]]*\]/g;
const TEXT_EXTENSIONS = new Set([".html", ".txt", ".js", ".json", ".xml", ".css", ".rsc", ".map"]);
const LOCALES = ["pt", "en"];
const IS_GITHUB = process.env.GITHUB_ACTIONS === "true";

const { pt } = await import(new URL("../content/pt.ts", import.meta.url).href);
const { en } = await import(new URL("../content/en.ts", import.meta.url).href);
const { PROFILE } = await import(new URL("../content/profile.ts", import.meta.url).href);

const errors = [];
const warnings = [];

/** Nome legível de um item de lista (id, name ou label), para o log apontar o lugar certo. */
function itemName(value, index) {
  if (value && typeof value === "object") {
    for (const key of ["id", "name", "label"]) {
      if (typeof value[key] === "string") return value[key];
    }
  }
  return String(index);
}

/** Percorre o dicionário e devolve [caminho, texto] de cada string com marcador. */
function findMarkers(value, path = "") {
  if (typeof value === "string") return value.includes(MARKER) ? [[path, value]] : [];
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => findMarkers(item, `${path}[${itemName(item, index)}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) =>
      findMarkers(item, path ? `${path}.${key}` : key),
    );
  }
  return [];
}

function listTextFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) return listTextFiles(fullPath);
    return TEXT_EXTENSIONS.has(extname(entry.name)) ? [fullPath] : [];
  });
}

// --- 1. O que ficou escondido (aviso) ------------------------------------------------------
for (const [locale, dictionary] of [
  ["pt", pt],
  ["en", en],
]) {
  for (const [path, text] of findMarkers(dictionary)) {
    const isWholeItem = text.replace(MARKER_PATTERN, "").trim().length === 0;
    const isUndatedJourneyItem = isWholeItem && /^journey\.items\[[^\]]+\]\.period$/.test(path);
    let outcome = "publicado sem o [PREENCHER]";
    if (isUndatedJourneyItem) outcome = "item inteiro fora da Trajetória (sem data)";
    else if (isWholeItem) outcome = "escondido (só tinha [PREENCHER])";
    warnings.push(`${locale}: ${path} → ${outcome}`);
  }
}

const hasResume = existsSync(join(ROOT, "public", PROFILE.resumePath));
if (!hasResume) {
  warnings.push(
    `currículo: public${PROFILE.resumePath} não existe → botões de currículo escondidos`,
  );
}

// --- 2. Bloqueios ---------------------------------------------------------------------------
if (!existsSync(OUT_DIR)) {
  errors.push("out/ não existe: rode `npm run build` antes.");
} else {
  const files = listTextFiles(OUT_DIR);

  const withMarker = files.filter((file) => readFileSync(file, "utf8").includes(MARKER));
  for (const file of withMarker) {
    errors.push(`"[PREENCHER" visível no site publicado: ${relative(ROOT, file)}`);
  }

  for (const locale of LOCALES) {
    const pagePath = join(OUT_DIR, locale, "index.html");
    if (!existsSync(pagePath)) {
      errors.push(`página não gerada: ${relative(ROOT, pagePath)}`);
      continue;
    }
    const html = readFileSync(pagePath, "utf8");
    const required = [
      ['id="contato"', "seção de contato"],
      [`href="mailto:${PROFILE.email}"`, "e-mail (mailto)"],
      [`href="${PROFILE.links.linkedin}"`, "LinkedIn"],
      [`href="${PROFILE.links.github}"`, "GitHub"],
    ];
    for (const [snippet, label] of required) {
      if (!html.includes(snippet)) errors.push(`contato incompleto em /${locale}/: falta ${label}`);
    }
    if (!hasResume && html.includes(PROFILE.resumePath)) {
      errors.push(`/${locale}/ aponta para o currículo, mas o PDF não existe`);
    }
  }
}

// --- Relatório ------------------------------------------------------------------------------
const annotate = (level, message) => (IS_GITHUB ? `::${level}::${message}` : `  - ${message}`);

if (warnings.length > 0) {
  console.log(`\nEscondido do site publicado (${warnings.length}):`);
  for (const message of warnings) console.log(annotate("warning", message));
}

if (errors.length > 0) {
  console.error(`\nDeploy bloqueado (${errors.length}):`);
  for (const message of errors) console.error(annotate("error", message));
  process.exit(1);
}

console.log("\nExport verificado: nenhum [PREENCHER] visível e contato completo.");
