import type { Dictionary } from "@/content/schema";
import { isTechnologyId, TECHNOLOGIES } from "@/content/technologies";
import { cn } from "@/lib/utils";

import { TechIcon } from "./tech-icon";

type TechGridProps = {
  groups: Dictionary["technologies"]["groups"];
};

const NON_SLUG_CHARACTERS = /[^a-z0-9]+/g;

function toSlug(text: string): string {
  return text.normalize("NFD").toLowerCase().replace(NON_SLUG_CHARACTERS, "-");
}

/**
 * Tecnologias por área, uma linha por grupo separada por divisória: o nome do grupo à esquerda
 * e os itens (ícone + nome) numa grade de colunas fixas, para que os nomes fiquem alinhados
 * entre os grupos e dê para ler tudo de relance. Sem cartões.
 *
 * Hover (o variant hover do Tailwind já exige @media (hover: hover)): o ícone troca do tom
 * apagado para a cor da marca e dá um "pop" curto (só com motion-safe); o nome clareia.
 */
export function TechGrid({ groups }: TechGridProps) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {groups.map((group) => {
        const headingId = `grupo-${toSlug(group.name)}`;
        return (
          <div
            key={group.name}
            role="group"
            aria-labelledby={headingId}
            className="grid gap-3 py-5 sm:grid-cols-12 sm:items-center sm:gap-6 sm:py-6"
          >
            <h3
              id={headingId}
              className="text-label font-semibold text-muted-foreground font-stretch-semi-condensed sm:col-span-3 lg:col-span-2"
            >
              {group.name}
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:col-span-9 sm:grid-cols-3 lg:col-span-10 lg:grid-cols-5">
              {group.items.flatMap((id) => {
                if (!isTechnologyId(id)) return [];
                const technology = TECHNOLOGIES[id];
                return [
                  <li key={id} className="group flex items-center gap-2.5 font-semibold">
                    <TechIcon
                      icon={technology.icon}
                      className={cn(
                        "size-5 shrink-0 text-muted-foreground transition-colors duration-200 ease-button",
                        technology.hoverClassName,
                        "motion-safe:group-hover:animate-tech-pop",
                      )}
                    />
                    <span className="text-foreground/80 transition-colors duration-200 ease-button group-hover:text-foreground">
                      {technology.name}
                    </span>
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
