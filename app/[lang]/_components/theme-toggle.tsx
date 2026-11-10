"use client";

import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DARK_CLASS, THEME_STORAGE_KEY } from "@/lib/theme";

type ThemeToggleProps = {
  /** Rótulo acessível (traduzido). */
  label: string;
};

/**
 * Alterna entre tema claro e escuro e salva a escolha.
 * O ícone é decidido só por CSS (classe .dark), então não há estado nem divergência de hidratação.
 */
export function ThemeToggle({ label }: ThemeToggleProps) {
  function handleToggle() {
    const isDark = document.documentElement.classList.toggle(DARK_CLASS);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      // Armazenamento bloqueado (modo privado): o tema vale só para esta visita.
    }
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className="size-11 rounded-full text-foreground hover:bg-accent hover:text-accent-foreground"
    >
      <Sun className="hidden size-5 dark:block" aria-hidden="true" />
      <Moon className="size-5 dark:hidden" aria-hidden="true" />
    </Button>
  );
}
