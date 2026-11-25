import type { Dictionary, Project } from "@/content/schema";
import { toPublishableText } from "@/lib/fill-marker";
import { cn } from "@/lib/utils";

import { FillText } from "../fill-text";

type ProjectCaseProps = {
  project: Project;
  labels: Dictionary["projects"]["labels"];
  /** Em duas colunas a partir de sm (usado no destaque). */
  isTwoColumn?: boolean;
};

/**
 * O estudo de caso curto: problema, o que fiz e resultado, como pares rótulo → texto.
 * Em produção, "O que fiz" some enquanto for só um [PREENCHER].
 */
export function ProjectCase({ project, labels, isTwoColumn = false }: ProjectCaseProps) {
  const rows = [
    { label: labels.problem, text: project.problem },
    { label: labels.role, text: project.role },
    { label: labels.result, text: project.result },
  ].flatMap((row) => {
    const text = toPublishableText(row.text);
    return text === null ? [] : [{ label: row.label, text }];
  });

  return (
    <dl
      className={cn(
        "space-y-4",
        isTwoColumn && "sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-5 sm:space-y-0",
      )}
    >
      {rows.map((row) => (
        <div key={row.label}>
          <dt className="text-label font-semibold text-muted-foreground">{row.label}</dt>
          <dd className="mt-1 text-pretty">
            <FillText text={row.text} />
          </dd>
        </div>
      ))}
      <div>
        <dt className="text-label font-semibold text-muted-foreground">{labels.stack}</dt>
        <dd className="mt-1">{project.stack.join(", ")}</dd>
      </div>
    </dl>
  );
}
