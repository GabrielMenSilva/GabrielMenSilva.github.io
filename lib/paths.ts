import type { Locale } from "@/lib/i18n";

/**
 * Subcaminho do GitHub Pages (ex.: "/portfolio"). Vazio em desenvolvimento.
 * `next/link` e `redirect` já aplicam o basePath sozinhos; arquivos de `public/`
 * referenciados por string (imagens com `unoptimized`, PDF) precisam de `withBasePath`.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const LOCAL_SITE_URL = "http://localhost:3000";

/** URL pública do site, sem barra final e já com o basePath. */
export const SITE_URL = `${(process.env.NEXT_PUBLIC_SITE_URL ?? LOCAL_SITE_URL).replace(/\/$/, "")}`;

/** Prefixa um caminho de `public/` com o basePath. */
export function withBasePath(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}

/** URL absoluta (para Open Graph, sitemap, JSON-LD). */
export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Caminho da página inicial de um idioma (com barra final, como o export gera). */
export function localePath(locale: Locale): string {
  return `/${locale}/`;
}
