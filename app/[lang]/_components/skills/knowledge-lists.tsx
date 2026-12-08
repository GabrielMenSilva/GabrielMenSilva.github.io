import type { Dictionary } from "@/content/schema";
import { cn } from "@/lib/utils";

import { SECTION_IDS } from "../nav-items";
import { KnowledgeCard } from "./knowledge-card";

type KnowledgeListsProps = {
  knowledge: Dictionary["knowledge"];
};

type SkillListProps = {
  id: string;
  list: Dictionary["knowledge"]["hardSkills"];
  /** Colunas da grade de cards (as hard skills têm mais itens que as soft skills). */
  gridClassName: string;
};

/** Um grupo de competências: título (h4) e a grade de cards que viram. */
function SkillList({ id, list, gridClassName }: SkillListProps) {
  return (
    <div role="group" aria-labelledby={id}>
      <h4
        id={id}
        className="text-label font-semibold text-muted-foreground font-stretch-semi-condensed"
      >
        {list.title}
      </h4>
      <ul className={cn("mt-4 grid gap-3 sm:gap-4", gridClassName)}>
        {list.items.map((item) => (
          <KnowledgeCard
            key={item.id}
            id={item.id}
            name={item.name}
            description={item.description}
          />
        ))}
      </ul>
    </div>
  );
}

/**
 * Conhecimentos, dentro da seção Habilidades: cards com ícone e nome que viram (mouse por cima,
 * toque ou teclado) para mostrar do que se trata. Ocupa a largura "wide" da seção, maior que a da
 * página. Hard skills em 3×3 e soft skills em 2×2, lado a lado a partir de `lg` (colunas 3fr/2fr
 * para os cards terem quase a mesma largura); empilhadas no celular.
 */
export function KnowledgeLists({ knowledge }: KnowledgeListsProps) {
  return (
    <div id={SECTION_IDS.knowledge} className="mt-20 sm:mt-24">
      <h3 className="text-h3 font-extrabold font-stretch-expanded">{knowledge.title}</h3>
      <div className="mt-10 grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-12">
        <SkillList
          id="lista-hard-skills"
          list={knowledge.hardSkills}
          gridClassName="grid-cols-2 sm:grid-cols-3"
        />
        <SkillList
          id="lista-soft-skills"
          list={knowledge.softSkills}
          gridClassName="grid-cols-2 sm:grid-cols-4 lg:grid-cols-2"
        />
      </div>
    </div>
  );
}
