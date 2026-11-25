import { createCn } from "cn/config";

/**
 * Tamanhos de fonte do tema (app/globals.css → --text-*). Sem esta lista, o merge trata
 * `text-label` como cor e descarta o tamanho quando a classe aparece junto de uma cor
 * (ex.: cn("text-label", "text-muted-foreground") perdia o text-label).
 */
const THEME_FONT_SIZES = ["micro", "label", "body", "lead", "h3", "title", "hero"];

/** clsx + tailwind-merge (pacote `cn`), ciente dos tokens do tema. */
export const cn = createCn({
  extend: { classGroups: { "font-size": [{ text: THEME_FONT_SIZES }] } },
});
