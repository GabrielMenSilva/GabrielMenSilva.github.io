import { createCn } from "cn/config";

/**
 * Tamanhos de fonte do tema (app/globals.css → --text-*). Sem esta lista, o merge trata
 * `text-label` como cor e descarta o tamanho quando a classe aparece junto de uma cor
 * (ex.: cn("text-label", "text-muted-foreground") perdia o text-label).
 */
const THEME_FONT_SIZES = ["micro", "tile-label", "label", "body", "lead", "h3", "title", "hero"];

/** Sombras do tema (--shadow-*): sem a lista, `shadow-tile-glow` seria lida como cor. */
const THEME_SHADOWS = ["soft", "glow", "tile-glow", "nav-sheen", "nav-underline", "nav-active"];

/** Larguras máximas do tema (--container-*): sem a lista, max-w-page e max-w-wide não se substituem. */
const THEME_CONTAINERS = ["page", "copy", "headline", "wide"];

/** clsx + tailwind-merge (pacote `cn`), ciente dos tokens do tema. */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: THEME_FONT_SIZES }],
      shadow: [{ shadow: THEME_SHADOWS }],
      "max-w": [{ "max-w": THEME_CONTAINERS }],
    },
  },
});
