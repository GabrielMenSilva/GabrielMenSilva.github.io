import type { Dictionary } from "@/content/schema";
import { isTechnologyId, TECH_TONE_HOVER_CLASSES, TECHNOLOGIES } from "@/content/technologies";
import { cn } from "@/lib/utils";

import { TechIcon } from "./tech-icon";

type TechGridProps = {
  groups: Dictionary["technologies"]["groups"];
};

type TechTileProps = {
  id: string;
};

const NON_SLUG_CHARACTERS = /[^a-z0-9]+/g;

function toSlug(text: string): string {
  return text.normalize("NFD").toLowerCase().replace(NON_SLUG_CHARACTERS, "-");
}

/**
 * Um quadrado de tecnologia: logo colorido em cima, nome embaixo. Não é clicável nem focável.
 * Hover (o variant hover do Tailwind já exige @media (hover: hover)): a borda e um brilho
 * suave ganham a cor da tecnologia, o quadrado sobe 2px, o logo dá um "pop" curto e o nome
 * clareia. Com movimento reduzido sobra só a troca de cor da borda e do nome.
 */
function TechTile({ id }: TechTileProps) {
  if (!isTechnologyId(id)) return null;
  const technology = TECHNOLOGIES[id];

  return (
    <li
      className={cn(
        "group flex size-tile flex-col items-center justify-center gap-2 rounded-nav-item border border-border bg-tile px-1",
        "transition-[translate,border-color,box-shadow] duration-250 ease-button",
        "motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-tile-glow",
        TECH_TONE_HOVER_CLASSES[technology.tone],
      )}
    >
      <TechIcon
        icon={technology.icon}
        className="size-10 shrink-0 motion-safe:group-hover:animate-tech-pop"
      />
      <span className="font-semibold whitespace-nowrap text-foreground/75 text-tile-label transition-colors duration-250 ease-button group-hover:text-foreground">
        {technology.name}
      </span>
    </li>
  );
}

/**
 * Habilidades em cards, um por tópico (h3), com as tecnologias em quadrados de tamanho fixo
 * que quebram linha conforme a largura. 1 coluna no celular, 2 a partir de `md` e 3 a partir
 * de `xl` (abaixo disso o card não comporta 3 quadrados lado a lado). Cards da mesma linha
 * têm a mesma altura (grid stretch).
 */
export function TechGrid({ groups }: TechGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {groups.map((group) => {
        const headingId = `grupo-${toSlug(group.name)}`;
        return (
          <section
            key={group.name}
            aria-labelledby={headingId}
            className="rounded-lg border border-border bg-card p-4"
          >
            <h3 id={headingId} className="text-lead font-bold">
              {group.name}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((id) => (
                <TechTile key={id} id={id} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
