import { Inter } from "next/font/google";

/**
 * Família única do site: Inter variável com eixo óptico (opsz).
 * Com `font-optical-sizing: auto`, títulos grandes usam o corte "display" e o corpo, o de texto.
 * next/font hospeda o arquivo junto do build (sem requisição ao Google em produção).
 */
export const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});
