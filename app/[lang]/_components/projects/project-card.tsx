import { Award } from "lucide-react";
import Image from "next/image";

import type { Dictionary, Project } from "@/content/schema";
import { withBasePath } from "@/lib/paths";

import { ProjectLinks } from "./project-links";

type ProjectCardProps = {
  project: Project;
  labels: Dictionary["projects"]["labels"];
  opensInNewTab: string;
};

/** Na grade: 1 coluna no celular, 2 a partir de sm e 3 a partir de lg. */
const IMAGE_SIZES = "(min-width: 1024px) 23rem, (min-width: 640px) 50vw, 100vw";

/**
 * Card compacto de projeto: captura real em cima e, embaixo, nome, resumo, tecnologias e os
 * links (GitHub sempre; site publicado quando existe). O projeto premiado ganha um selo.
 */
export function ProjectCard({ project, labels, opensInNewTab }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground transition-colors duration-250 hover:border-violet-light/60">
      <div className="relative overflow-hidden border-b border-border">
        <Image
          src={withBasePath(project.image.src)}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes={IMAGE_SIZES}
          className="aspect-16/10 w-full object-cover object-top transition-transform duration-500 ease-button motion-safe:group-hover:scale-103"
        />
        {project.award ? (
          <p className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-violet-light/40 bg-background/85 px-2.5 py-1 text-label font-semibold text-brand backdrop-blur-sm">
            <Award className="size-3.5" aria-hidden="true" />
            {labels.awarded}
          </p>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lead font-bold">{project.title}</h3>
        <p className="mt-2 line-clamp-3 text-label text-pretty text-muted-foreground">
          {project.summary}
        </p>

        <ul aria-label={labels.stack} className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((technology) => (
            <li
              key={technology}
              className="rounded-full bg-accent px-2.5 py-0.5 text-label text-accent-foreground"
            >
              {technology}
            </li>
          ))}
        </ul>

        <ProjectLinks
          links={project.links}
          labels={labels}
          opensInNewTab={opensInNewTab}
          className="mt-auto pt-4"
        />
      </div>
    </article>
  );
}
