/** Chave do localStorage com a preferência de tema ("light" | "dark"). */
export const THEME_STORAGE_KEY = "theme";

/** Classe aplicada no <html> para o tema escuro (ver @custom-variant dark em globals.css). */
export const DARK_CLASS = "dark";

/**
 * Script executado antes da primeira pintura: aplica o tema salvo ou o do sistema,
 * evitando o "flash" de tema errado. Mantido mínimo e sem dependências.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("${DARK_CLASS}",d)}catch(e){}})();`;
