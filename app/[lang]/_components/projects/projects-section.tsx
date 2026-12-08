import type { Dictionary } from "@/content/schema";
import { PROFILE } from "@/content/profile";

import { ExternalLink } from "../external-link";
import { SECTION_IDS } from "../nav-items";
import { Section, SectionHeading } from "../section";
import { CertificateCard } from "./certificate-card";
import { ProjectCard } from "./project-card";
import { ProjectsTabs } from "./projects-tabs";

type ProjectsSectionProps = {
  projects: Dictionary["projects"];
  opensInNewTab: string;
};

/** Grade dos cards: um embaixo do outro no celular, 2 lado a lado a partir de sm, 3 em lg. */
const GRID_CLASS = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";

/**
 * Projetos e certificados na mesma seção, trocados por duas abas. Os cards são compactos e
 * ficam lado a lado; todo projeto leva ao código no GitHub.
 */
export function ProjectsSection({ projects, opensInNewTab }: ProjectsSectionProps) {
  const { labels } = projects;

  return (
    <Section id={SECTION_IDS.projects} title={projects.title} hasOwnHeading>
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          sectionId={SECTION_IDS.projects}
          title={projects.title}
          intro={projects.intro}
        />
        <ExternalLink href={PROFILE.links.github} opensInNewTab={opensInNewTab}>
          {labels.allOnGithub}
        </ExternalLink>
      </div>

      <ProjectsTabs
        label={labels.tabs}
        tabs={[
          {
            id: "projetos",
            label: labels.projectsTab,
            count: projects.items.length,
            panel: (
              <ul className={GRID_CLASS}>
                {projects.items.map((project) => (
                  <li key={project.id}>
                    <ProjectCard project={project} labels={labels} opensInNewTab={opensInNewTab} />
                  </li>
                ))}
              </ul>
            ),
          },
          {
            id: "certificados",
            label: labels.certificatesTab,
            count: projects.certificates.length,
            panel: (
              <ul className={GRID_CLASS}>
                {projects.certificates.map((certificate) => (
                  <li key={certificate.id}>
                    <CertificateCard
                      certificate={certificate}
                      labels={labels}
                      opensInNewTab={opensInNewTab}
                    />
                  </li>
                ))}
              </ul>
            ),
          },
        ]}
      />
    </Section>
  );
}
