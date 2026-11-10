import type { Dictionary } from "@/content/schema";

/** Ids das seções da página (âncoras usadas no menu e nos links internos). */
export const SECTION_IDS = {
  hero: "inicio",
  about: "sobre",
  technologies: "tecnologias",
  knowledge: "conhecimentos",
  skills: "skills",
  softSkills: "soft-skills",
  projects: "projetos",
  contact: "contato",
} as const;

export type NavItem = { href: `#${string}`; label: string };

/** Itens do menu principal, na ordem das seções. */
export function getNavItems(nav: Dictionary["ui"]["nav"]): NavItem[] {
  return [
    { href: `#${SECTION_IDS.about}`, label: nav.about },
    { href: `#${SECTION_IDS.technologies}`, label: nav.technologies },
    { href: `#${SECTION_IDS.skills}`, label: nav.skills },
    { href: `#${SECTION_IDS.projects}`, label: nav.projects },
    { href: `#${SECTION_IDS.contact}`, label: nav.contact },
  ];
}
