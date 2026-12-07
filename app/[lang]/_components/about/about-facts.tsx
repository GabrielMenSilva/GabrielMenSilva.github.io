import { GraduationCap, Languages, MapPin, type LucideIcon } from "lucide-react";

import type { Dictionary } from "@/content/schema";

import { FillText } from "../fill-text";

/**
 * Ícone de cada fato, na ordem do conteúdo (formação, cidade, idiomas; a ordem é conferida em
 * content.test.ts). Um fato a mais fica sem ícone em vez de ganhar um errado.
 */
const FACT_ICONS: readonly LucideIcon[] = [GraduationCap, MapPin, Languages];

type AboutFactsProps = {
  facts: Dictionary["about"]["facts"];
};

/**
 * Fatos rápidos do Sobre (<dl>): três células lado a lado a partir de `sm`, separadas por linhas
 * finas, cada uma com um ícone violeta, o rótulo discreto e o valor em destaque.
 */
export function AboutFacts({ facts }: AboutFactsProps) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
      {facts.map((fact, index) => {
        const Icon = FACT_ICONS[index];
        return (
          <div
            key={fact.label}
            className="flex animate-reveal items-start gap-3 bg-background p-4 sm:flex-col sm:gap-3 sm:p-5"
          >
            {Icon ? (
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-md bg-accent text-violet-light"
              >
                <Icon className="size-5" />
              </span>
            ) : null}
            <div>
              <dt className="text-label text-muted-foreground">{fact.label}</dt>
              <dd className="mt-0.5 font-semibold text-pretty">
                <FillText text={fact.value} />
              </dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}
