import type { Dictionary } from "@/content/schema";

import { FillText } from "../fill-text";
import { SECTION_IDS } from "../nav-items";

type SkillsLedgerProps = {
  knowledge: Dictionary["knowledge"];
  softSkills: Dictionary["softSkills"];
};

type LedgerProps = {
  id: string;
  title: string;
  intro: string;
  rows: { term: string; detail: string }[];
};

/** Lista de pares (nome → evidência) em linhas com divisória: a estrutura é a do conteúdo. */
function Ledger({ id, title, intro, rows }: LedgerProps) {
  return (
    <div id={id} className="scroll-mt-28">
      <h3 className="text-h3 font-extrabold font-stretch-expanded">{title}</h3>
      <p className="mt-2 max-w-copy text-pretty text-muted-foreground">{intro}</p>
      <dl className="mt-6 divide-y divide-border border-y border-border">
        {rows.map((row) => (
          <div key={row.term} className="grid gap-1 py-4 sm:grid-cols-5 sm:items-baseline sm:gap-6">
            <dt className="font-semibold sm:col-span-2">{row.term}</dt>
            <dd className="text-pretty text-muted-foreground sm:col-span-3">
              <FillText text={row.detail} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Conhecimentos e soft skills, abaixo dos cartões de tecnologia (que já trazem "onde usei"). */
export function SkillsLedger({ knowledge, softSkills }: SkillsLedgerProps) {
  return (
    <div className="mx-auto grid max-w-page gap-16 px-4 pt-8 pb-24 sm:px-6 sm:pb-32 lg:grid-cols-2 lg:px-8">
      <Ledger
        id={SECTION_IDS.knowledge}
        title={knowledge.title}
        intro={knowledge.intro}
        rows={knowledge.items.map((item) => ({ term: item.name, detail: item.description }))}
      />
      <Ledger
        id={SECTION_IDS.softSkills}
        title={softSkills.title}
        intro={softSkills.intro}
        rows={softSkills.items.map((item) => ({ term: item.name, detail: item.evidence }))}
      />
    </div>
  );
}
