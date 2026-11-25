import { Fira_Code, Mona_Sans } from "next/font/google";

/**
 * Família principal: Mona Sans variável (pesos 200–900, largura 75–125).
 * A largura é a voz tipográfica: títulos expandidos (font-stretch 125%), texto normal (100%)
 * e rótulos semicondensados (87.5%). Subset latin cobre o português (acentos, ç, ã).
 * next/font hospeda o arquivo no build e gera um fallback com métricas ajustadas (evita CLS).
 */
export const monaSans = Mona_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-mona",
  display: "swap",
});

/** Mono só para detalhes: rótulos de seção ("[ 01 ] SOBRE") e o caminho na barra ("~/sobre"). */
export const firaCode = Fira_Code({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-fira",
  display: "swap",
});

/** Classes das variáveis de fonte para o <html> de cada root layout. */
export const FONT_VARIABLES = `${monaSans.variable} ${firaCode.variable}`;
