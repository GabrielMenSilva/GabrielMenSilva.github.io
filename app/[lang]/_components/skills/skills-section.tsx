import type { Dictionary } from "@/content/schema";
import { countTechnologies } from "@/content/technologies";
import { formatTemplate } from "@/lib/format-template";
import { splitIntoColumns } from "@/lib/split-columns";

import { SECTION_IDS } from "../nav-items";
import { SkillsLedger } from "./skills-ledger";
import { TechColumn } from "./tech-column";

type SkillsSectionProps = {
  technologies: Dictionary["technologies"];
  knowledge: Dictionary["knowledge"];
  softSkills: Dictionary["softSkills"];
};

const HEADING_ID = `${SECTION_IDS.skills}-titulo`;

/**
 * Habilidades (segunda assinatura visual do site).
 * Telas grandes: o título gigante fica fixo (position: sticky) no centro enquanto as duas
 * colunas de cartões sobem pelas laterais, cada uma num ritmo (parallax por
 * animation-timeline: view(), só com suporte e sem prefers-reduced-motion).
 * Sem suporte ou com movimento reduzido: mesma composição, colunas no ritmo da rolagem,
 * a segunda deslocada para baixo (escalonada de propósito).
 * Telas menores: título normal e cartões em uma ou duas colunas, sem efeito.
 */
export function SkillsSection({ technologies, knowledge, softSkills }: SkillsSectionProps) {
  const [leadColumn, lagColumn] = splitIntoColumns(technologies.groups);
  const summary = formatTemplate(technologies.countTemplate, {
    count: countTechnologies(technologies.groups),
    groups: technologies.groups.length,
  });

  return (
    <section id={SECTION_IDS.skills} aria-labelledby={HEADING_ID} className="relative defer-render">
      <div className="mx-auto max-w-page px-4 pt-24 sm:px-6 sm:pt-32 lg:px-8 lg:pt-0">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:items-center lg:justify-center lg:text-center">
          <h2
            id={HEADING_ID}
            className="text-title font-extrabold text-brand font-stretch-expanded lg:text-giant"
          >
            {technologies.title}
          </h2>
          <p className="mt-4 max-w-sm text-lead text-pretty text-muted-foreground lg:mt-6">
            {summary}
          </p>
        </div>

        <div className="relative mt-12 grid gap-10 sm:grid-cols-2 sm:gap-6 lg:-mt-screen lg:grid-cols-12 lg:gap-6 lg:pt-screen lg:pb-48">
          <TechColumn
            groups={leadColumn}
            usageLabel={technologies.usageLabel}
            className="parallax-lead lg:col-span-4"
          />
          <TechColumn
            groups={lagColumn}
            usageLabel={technologies.usageLabel}
            className="parallax-lag sm:mt-24 lg:col-span-4 lg:col-start-9 lg:mt-28"
          />
        </div>
      </div>

      <SkillsLedger knowledge={knowledge} softSkills={softSkills} />
    </section>
  );
}
