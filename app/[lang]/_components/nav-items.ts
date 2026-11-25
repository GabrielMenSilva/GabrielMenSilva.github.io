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

export type NavItem = {
  id: string;
  href: `#${string}`;
  label: string;
  /** Caminho mostrado na barra quando a seção está ativa ("~/sobre", "~/about"). */
  path: string;
};

const DIACRITICS = /\p{Diacritic}/gu;
const NON_SLUG_CHARACTERS = /[^a-z0-9]+/g;

/** "Trajetória" → "~/trajetoria": o caminho segue o idioma da página. */
export function toSectionPath(label: string): string {
  const slug = label
    .normalize("NFD")
    .replace(DIACRITICS, "")
    .toLowerCase()
    .replace(NON_SLUG_CHARACTERS, "-");
  return `~/${slug}`;
}

/** Itens do menu principal, na ordem das seções (6 links). */
export function getNavItems(nav: Dictionary["ui"]["nav"]): NavItem[] {
  const entries: [string, string][] = [
    [SECTION_IDS.hero, nav.home],
    [SECTION_IDS.about, nav.about],
    [SECTION_IDS.skills, nav.skills],
    [SECTION_IDS.projects, nav.projects],
    [SECTION_IDS.journey, nav.journey],
    [SECTION_IDS.contact, nav.contact],
  ];
  return entries.map(([id, label]) => ({
    id,
    href: `#${id}`,
    label,
    path: toSectionPath(label),
  }));
}
