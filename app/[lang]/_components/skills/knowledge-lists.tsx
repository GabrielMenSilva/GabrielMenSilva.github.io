import type { Dictionary } from "@/content/schema";

import { SECTION_IDS } from "../nav-items";

type KnowledgeListsProps = {
  knowledge: Dictionary["knowledge"];
};

type SkillListProps = {
  id: string;
  list: Dictionary["knowledge"]["hardSkills"];
};

/** Uma lista de competências: título (h4) e um nome por linha, com divisórias finas. */
function SkillList({ id, list }: SkillListProps) {
  return (
    <div role="group" aria-labelledby={id}>
      <h4
        id={id}
        className="text-label font-semibold text-muted-foreground font-stretch-semi-condensed"
      >
        {list.title}
      </h4>
      <ul className="mt-3 divide-y divide-border border-y border-border">
        {list.items.map((item) => (
          <li key={item} className="py-3 font-semibold">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Conhecimentos, dentro da seção Habilidades: hard skills e soft skills lado a lado a partir
 * de `lg` e empilhadas no celular. Só os nomes (uma lista por coluna, por isso <ul>, não <table>).
 */
export function KnowledgeLists({ knowledge }: KnowledgeListsProps) {
  return (
    <div id={SECTION_IDS.knowledge} className="mt-20 sm:mt-24">
      <h3 className="text-h3 font-extrabold font-stretch-expanded">{knowledge.title}</h3>
      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <SkillList id="lista-hard-skills" list={knowledge.hardSkills} />
        <SkillList id="lista-soft-skills" list={knowledge.softSkills} />
      </div>
    </div>
  );
}
