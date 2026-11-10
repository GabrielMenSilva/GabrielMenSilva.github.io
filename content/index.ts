import "server-only";

import { cache } from "react";

import { en } from "@/content/en";
import { pt } from "@/content/pt";
import { dictionarySchema, type Dictionary } from "@/content/schema";
import { isTechnologyId } from "@/content/technologies";
import type { Locale } from "@/lib/i18n";

const DICTIONARIES: Record<Locale, Dictionary> = { pt, en };

/**
 * Regras que o schema sozinho não cobre: toda tecnologia citada existe no catálogo
 * e nenhuma aparece duas vezes (a contagem exibida é calculada a partir desta lista).
 */
export function assertTechnologiesAreValid(dictionary: Dictionary, label: string): void {
  const ids = dictionary.technologies.groups.flatMap((group) => group.items.map((item) => item.id));
  const unknown = ids.filter((id) => !isTechnologyId(id));
  if (unknown.length > 0) {
    throw new Error(
      `[${label}] tecnologias fora de content/technologies.ts: ${unknown.join(", ")}`,
    );
  }
  const duplicated = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicated.length > 0) {
    throw new Error(`[${label}] tecnologias repetidas: ${duplicated.join(", ")}`);
  }
}

/**
 * Retorna o dicionário validado de um idioma. Roda só no build (servidor):
 * se o conteúdo violar o schema ou as regras acima, o build falha.
 */
export const getDictionary = cache((locale: Locale): Dictionary => {
  const dictionary = dictionarySchema.parse(DICTIONARIES[locale]);
  assertTechnologiesAreValid(dictionary, `content/${locale}`);
  return dictionary;
});
