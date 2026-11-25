import { readFileSync } from "node:fs";
import { join } from "node:path";

import { TECH_TONE_HOVER_CLASSES, TECHNOLOGIES } from "@/content/technologies";

/**
 * Contraste dos logos (WCAG 1.4.11, componentes gráficos: 3:1) contra o fundo do quadrado.
 * Lê os tokens direto de app/globals.css, então o teste acompanha qualquer ajuste de cor.
 */
const MIN_GRAPHIC_CONTRAST = 3;
const CSS = readFileSync(join(process.cwd(), "app", "globals.css"), "utf8");
const HEX_TOKEN = /--color-([a-z-]+):\s*(#[0-9a-f]{6});/gi;
const TOKENS = new Map([...CSS.matchAll(HEX_TOKEN)].map((match) => [match[1], match[2]]));

function channel(value: number): number {
  const srgb = value / 255;
  return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const [red, green, blue] = [1, 3, 5].map((start) =>
    channel(Number.parseInt(hex.slice(start, start + 2), 16)),
  );
  return 0.2126 * (red ?? 0) + 0.7152 * (green ?? 0) + 0.0722 * (blue ?? 0);
}

function contrast(foreground: string, background: string): number {
  const [lighter, darker] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return ((lighter ?? 0) + 0.05) / ((darker ?? 0) + 0.05);
}

function token(name: string): string {
  const value = TOKENS.get(name);
  if (!value) throw new Error(`token --color-${name} não encontrado (ou não é hex)`);
  return value;
}

const FILL_TOKENS = [
  ...new Set(
    Object.values(TECHNOLOGIES).flatMap((technology) =>
      technology.icon.paths.map((path) => path.className.replace(/^fill-/, "")),
    ),
  ),
];

describe("cores das tecnologias", () => {
  it.each(FILL_TOKENS)("o logo em %s tem contraste ≥ 3:1 com o quadrado", (name) => {
    expect(contrast(token(name), token("tile"))).toBeGreaterThanOrEqual(MIN_GRAPHIC_CONTRAST);
  });

  it("o hover de cada tom usa a cor de um token existente (borda e brilho)", () => {
    for (const classes of Object.values(TECH_TONE_HOVER_CLASSES)) {
      const [border, glow] = classes.split(" ");
      const borderToken = border?.match(/^hover:border-(tech-[a-z-]+)$/)?.[1];
      const glowToken = glow?.match(/^motion-safe:hover:shadow-(tech-[a-z-]+)\/\d+$/)?.[1];
      expect(borderToken).toBeDefined();
      expect(glowToken).toBe(borderToken);
      expect(TOKENS.has(borderToken ?? "")).toBe(true);
    }
  });
});
