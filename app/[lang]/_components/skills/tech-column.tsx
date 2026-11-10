import type { Dictionary } from "@/content/schema";
import { isTechnologyId, TECHNOLOGIES } from "@/content/technologies";
import { cn } from "@/lib/utils";

import { FillText } from "../fill-text";
import { TechIcon } from "./tech-icon";

type TechnologyGroup = Dictionary["technologies"]["groups"][number];

type TechColumnProps = {
  groups: TechnologyGroup[];
  /** Rótulo lido antes do "onde usei" de cada cartão (só para leitores de tela). */
  usageLabel: string;
  className?: string;
};

const NON_SLUG_CHARACTERS = /[^a-z0-9]+/g;

function toSlug(text: string): string {
  return text.normalize("NFD").toLowerCase().replace(NON_SLUG_CHARACTERS, "-");
}

/**
 * Uma coluna de cartões de tecnologia, agrupados. O nome do grupo é um h3 (estrutura real
 * do conteúdo) e cada tecnologia é um item de lista com h4 + onde foi usada.
 */
export function TechColumn({ groups, usageLabel, className }: TechColumnProps) {
  return (
    <div className={cn("flex flex-col gap-8", className)}>
      {groups.map((group) => {
        const headingId = `grupo-${toSlug(group.name)}`;
        return (
          <div key={group.name} role="group" aria-labelledby={headingId}>
            <h3
              id={headingId}
              className="mb-3 text-label font-bold text-brand font-stretch-semi-condensed"
            >
              {group.name}
            </h3>
            <ul className="flex flex-col gap-2.5">
              {group.items.flatMap((item) => {
                if (!isTechnologyId(item.id)) return [];
                const technology = TECHNOLOGIES[item.id];
                return [
                  <li
                    key={item.id}
                    className="rounded-lg border border-border bg-card px-4 py-3 sm:px-5 sm:py-4"
                  >
                    <div className="flex items-center gap-3">
                      <TechIcon icon={technology.icon} className="size-6 shrink-0 text-brand" />
                      <h4 className="text-lead font-bold font-stretch-expanded">
                        {technology.name}
                      </h4>
                    </div>
                    <p className="mt-2 text-label text-pretty text-muted-foreground">
                      <span className="sr-only">{usageLabel}: </span>
                      <FillText text={item.usage} />
                    </p>
                  </li>,
                ];
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
