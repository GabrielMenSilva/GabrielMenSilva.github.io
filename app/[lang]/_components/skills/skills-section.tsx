import type { Dictionary } from "@/content/schema";

import { SECTION_IDS } from "../nav-items";
import { Section } from "../section";
import { SkillsLedger } from "./skills-ledger";
import { TechGrid } from "./tech-grid";

type SkillsSectionProps = {
  technologies: Dictionary["technologies"];
  knowledge: Dictionary["knowledge"];
  softSkills: Dictionary["softSkills"];
};

/**
 * Habilidades: as tecnologias por área (ícone e nome, layout fixo) e, abaixo,
 * Conhecimentos e Soft skills como listas com divisória.
 */
export function SkillsSection({ technologies, knowledge, softSkills }: SkillsSectionProps) {
  return (
    <Section id={SECTION_IDS.skills} title={technologies.title}>
      <TechGrid groups={technologies.groups} />
      <SkillsLedger knowledge={knowledge} softSkills={softSkills} />
    </Section>
  );
}
