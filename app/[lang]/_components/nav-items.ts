import type { Dictionary } from "@/content/schema";

/** Ids das seções da página (âncoras usadas no menu e nos links internos). */
export const SECTION_IDS = {
  hero: "inicio",
  about: "sobre",
  skills: "habilidades",
  knowledge: "conhecimentos",
  softSkills: "soft-skills",
  projects: "projetos",
  journey: "trajetoria",
  contact: "contato",
} as const;

export type NavItem = { id: string; href: `#${string}`; label: string };

/** Itens do menu principal, na ordem das seções. */
export function getNavItems(nav: Dictionary["ui"]["nav"]): NavItem[] {
  return [
    { id: SECTION_IDS.about, href: `#${SECTION_IDS.about}`, label: nav.about },
    { id: SECTION_IDS.skills, href: `#${SECTION_IDS.skills}`, label: nav.skills },
    { id: SECTION_IDS.projects, href: `#${SECTION_IDS.projects}`, label: nav.projects },
    { id: SECTION_IDS.contact, href: `#${SECTION_IDS.contact}`, label: nav.contact },
  ];
}
