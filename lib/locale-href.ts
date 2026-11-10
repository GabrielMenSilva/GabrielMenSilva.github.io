import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/paths";

const VALID_HASH = /^#[\w-]+$/;

/**
 * Link para a home de outro idioma mantendo a seção atual (hash).
 * Só aceita hashes simples ("#projetos"); qualquer outra coisa é descartada.
 */
export function getLocaleHref(locale: Locale, hash: string): string {
  return `${localePath(locale)}${VALID_HASH.test(hash) ? hash : ""}`;
}
