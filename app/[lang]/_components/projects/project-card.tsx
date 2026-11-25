import { Award } from "lucide-react";
import Image from "next/image";

import type { Dictionary, Project } from "@/content/schema";
import { withBasePath } from "@/lib/paths";
import { cn } from "@/lib/utils";

import { ExternalLink } from "../external-link";
import { ProjectCase } from "./project-case";
import { ProjectLinks } from "./project-links";

type ProjectCardProps = {
  project: Project;
  labels: Dictionary["projects"]["labels"];
  opensInNewTab: string;
  /** Destaque: captura inteira em cima e o estudo de caso em duas colunas embaixo. */
  isFeatured?: boolean;
};

const FEATURED_IMAGE_SIZES = "(min-width: 1152px) 72rem, 100vw";
const STANDARD_IMAGE_SIZES = "(min-width: 768px) 34rem, 100vw";

/**
 * Um projeto como objeto: a captura real e o estudo de caso curto com a prova (site e código).
 * É o único lugar do site em que o conteúdo ganha cartão.
 */
/** Prêmio (quando houver) e links: a prova do projeto. */
function ProjectProof({ project, labels, opensInNewTab }: Omit<ProjectCardProps, "isFeatured">) {
  return (
    <>
      {project.award ? (
        <p className="mt-6 flex gap-2 border-t border-border pt-5 text-label text-pretty">
          <Award className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
          <span>
            <span className="sr-only">{labels.award}: </span>
            {project.award.title} ({project.award.issuer}).{" "}
            {project.award.href ? (
              <ExternalLink
                href={project.award.href}
                opensInNewTab={opensInNewTab}
                className="min-h-0"
              >
                {labels.viewCertificate}
              </ExternalLink>
            ) : null}
          </span>
        </p>
      ) : null}
      <ProjectLinks
        links={project.links}
        labels={labels}
        opensInNewTab={opensInNewTab}
        className="mt-5"
      />
    </>
  );
}

export function ProjectCard({
  project,
  labels,
  opensInNewTab,
  isFeatured = false,
}: ProjectCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-border bg-card text-card-foreground">
      <Image
        src={withBasePath(project.image.src)}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        sizes={isFeatured ? FEATURED_IMAGE_SIZES : STANDARD_IMAGE_SIZES}
        className={cn(
          "w-full border-b border-border",
          isFeatured ? "h-auto" : "aspect-16/10 object-cover object-top",
        )}
      />

      {/* No destaque em telas largas: nome e prova à esquerda, estudo de caso à direita. */}
      <div
        className={cn(
          "p-5 sm:p-7",
          isFeatured && "lg:grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:p-10",
        )}
      >
        <div className={cn(isFeatured && "lg:col-span-4 lg:row-start-1")}>
          <h3 className="text-h3 font-extrabold font-stretch-expanded">{project.title}</h3>
          <p className="mt-2 text-pretty text-muted-foreground">{project.summary}</p>
        </div>

        <div
          className={cn(
            "mt-6",
            isFeatured && "lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1 lg:mt-1",
          )}
        >
          <ProjectCase project={project} labels={labels} isTwoColumn={isFeatured} />
        </div>

        <div className={cn(isFeatured && "lg:col-span-4 lg:col-start-1 lg:row-start-2")}>
          <ProjectProof project={project} labels={labels} opensInNewTab={opensInNewTab} />
        </div>
      </div>
    </article>
  );
}
