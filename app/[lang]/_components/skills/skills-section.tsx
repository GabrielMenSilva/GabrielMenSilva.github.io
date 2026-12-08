import type { Dictionary } from "@/content/schema";

import { SECTION_IDS } from "../nav-items";
import { Section, SectionHeading } from "../section";
import { KnowledgeLists } from "./knowledge-lists";
import { TechGrid } from "./tech-grid";

type SkillsSectionProps = {
  technologies: Dictionary["technologies"];
  knowledge: Dictionary["knowledge"];
};

/**
 * Habilidades: as tecnologias por área (ícone e nome) e, abaixo, Conhecimentos
 * (hard skills e soft skills em cards que viram).
 * A seção tem a largura "wide": título e tecnologias ficam na largura da página (alinhados às
 * outras seções) e só Conhecimentos se abre para ocupar mais a tela.
 */
export function SkillsSection({ technologies, knowledge }: SkillsSectionProps) {
  return (
    <Section
      id={SECTION_IDS.skills}
      title={technologies.title}
      hasOwnHeading
      className="max-w-wide"
    >
      <div className="mx-auto max-w-page">
        <SectionHeading
          sectionId={SECTION_IDS.skills}
          title={technologies.title}
          className="mb-12 sm:mb-16"
        />
        <TechGrid groups={technologies.groups} />
      </div>
      <KnowledgeLists knowledge={knowledge} />
    </Section>
  );
}
