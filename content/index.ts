import "server-only";

import { cache } from "react";

import { en } from "@/content/en";
import { pt } from "@/content/pt";
import { dictionarySchema, type Dictionary } from "@/content/schema";
import { isTechnologyId } from "@/content/technologies";
import type { Locale } from "@/lib/i18n";

const DICTIONARIES: Record<Locale, Dictionary> = { pt, en };

/**
 * Retorna o dicionário validado de um idioma. Roda só no build (servidor):
 * se o conteúdo violar o schema ou citar uma tecnologia fora do catálogo, o build falha.
 */
export const getDictionary = cache((locale: Locale): Dictionary => {
  const dictionary = dictionarySchema.parse(DICTIONARIES[locale]);

  const unknownTechnologies = dictionary.technologies.groups
    .flatMap((group) => group.items)
    .filter((id) => !isTechnologyId(id));
  if (unknownTechnologies.length > 0) {
    throw new Error(
      `[content/${locale}] tecnologias fora de content/technologies.ts: ${unknownTechnologies.join(", ")}`,
    );
  }

  return dictionary;
});
