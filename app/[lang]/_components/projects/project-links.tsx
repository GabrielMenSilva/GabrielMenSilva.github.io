import type { Dictionary, Project } from "@/content/schema";
import { cn } from "@/lib/utils";

import { ExternalLink } from "../external-link";

type ProjectLinksProps = {
  links: Project["links"];
  labels: Dictionary["projects"]["labels"];
  opensInNewTab: string;
  className?: string;
};

/** A prova do projeto: site publicado (quando existe) e código. */
export function ProjectLinks({ links, labels, opensInNewTab, className }: ProjectLinksProps) {
  return (
    <div className={cn("flex flex-wrap gap-x-6", className)}>
      {links.demo ? (
        <ExternalLink href={links.demo} opensInNewTab={opensInNewTab}>
          {labels.demo}
        </ExternalLink>
      ) : null}
      {links.code ? (
        <ExternalLink href={links.code} opensInNewTab={opensInNewTab}>
          {labels.code}
        </ExternalLink>
      ) : null}
    </div>
  );
}
