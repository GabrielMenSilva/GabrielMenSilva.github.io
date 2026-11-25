import type { Dictionary } from "@/content/schema";
import { PROFILE } from "@/content/profile";

import { ExternalLink } from "../external-link";
import { SECTION_IDS } from "../nav-items";
import { Section, SectionHeading } from "../section";
import { ProjectCard } from "./project-card";
import { ProjectLinks } from "./project-links";

type ProjectsSectionProps = {
  projects: Dictionary["projects"];
  opensInNewTab: string;
};

/**
 * Projetos em três pesos: um destaque largo, cartões com captura e, por fim,
 * a lista "Também fiz" (uma linha por projeto, sem imagem).
 */
export function ProjectsSection({ projects, opensInNewTab }: ProjectsSectionProps) {
  const { labels } = projects;
  const featured = projects.items.filter((item) => item.prominence === "featured");
  const standard = projects.items.filter((item) => item.prominence === "standard");
  const compact = projects.items.filter((item) => item.prominence === "compact");

  return (
    <Section id={SECTION_IDS.projects} title={projects.title} hasOwnHeading>
      <div className="mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          sectionId={SECTION_IDS.projects}
          title={projects.title}
          intro={projects.intro}
        />
        <ExternalLink href={PROFILE.links.github} opensInNewTab={opensInNewTab}>
          {labels.allOnGithub}
        </ExternalLink>
      </div>

      <div className="space-y-6">
        {featured.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            labels={labels}
            opensInNewTab={opensInNewTab}
            isFeatured
          />
        ))}

        {standard.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {standard.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                labels={labels}
                opensInNewTab={opensInNewTab}
              />
            ))}
          </div>
        ) : null}
      </div>

      {compact.length > 0 ? (
        <div className="mt-16">
          <h3 className="text-lead font-bold">{labels.moreProjects}</h3>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {compact.map((project) => (
              <li
                key={project.id}
                className="grid gap-1 py-4 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <p className="font-bold md:col-span-3">{project.title}</p>
                <p className="text-pretty text-muted-foreground md:col-span-6">{project.summary}</p>
                <ProjectLinks
                  links={project.links}
                  labels={labels}
                  opensInNewTab={opensInNewTab}
                  className="md:col-span-3 md:justify-end"
                />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
