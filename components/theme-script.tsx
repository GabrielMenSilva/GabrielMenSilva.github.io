import { THEME_INIT_SCRIPT } from "@/lib/theme";

/**
 * Aplica o tema antes da hidratação. Deve ficar dentro do <head> do root layout
 * (o <html> precisa de `suppressHydrationWarning`, pois a classe muda antes do React).
 */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />;
}
