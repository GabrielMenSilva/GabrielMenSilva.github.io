import type { Dictionary } from "@/content/schema";

import { SECTION_IDS } from "../nav-items";
import { Section } from "../section";
import { KnowledgeLists } from "./knowledge-lists";
import { TechGrid } from "./tech-grid";

type SkillsSectionProps = {
  technologies: Dictionary["technologies"];
  knowledge: Dictionary["knowledge"];
};

/**
 * Habilidades: as tecnologias por área (ícone e nome) e, abaixo, Conhecimentos
 * (hard skills e soft skills, só os nomes).
 */
export function SkillsSection({ technologies, knowledge }: SkillsSectionProps) {
  return (
    <Section id={SECTION_IDS.skills} title={technologies.title}>
      <TechGrid groups={technologies.groups} />
      <KnowledgeLists knowledge={knowledge} />
    </Section>
  );
}
