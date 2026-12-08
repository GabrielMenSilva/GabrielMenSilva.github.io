import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import type { Dictionary, Project } from "@/content/schema";
import { cn } from "@/lib/utils";

import { GitHubIcon } from "../brand-icons";

type ProjectLinksProps = {
  links: Project["links"];
  labels: Dictionary["projects"]["labels"];
  opensInNewTab: string;
  className?: string;
};

type CardLinkProps = {
  href: string;
  icon: ReactNode;
  children: ReactNode;
  opensInNewTab: string;
};

/** Link pequeno de card: ícone, texto e aviso de nova aba para leitores de tela. */
function CardLink({ href, icon, children, opensInNewTab }: CardLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-3.5 text-label font-semibold",
        "outline-none focus-visible:ring-2 focus-visible:ring-glow",
        "transition-colors duration-200 hover:border-violet-light hover:bg-button-secondary-hover",
      )}
    >
      {icon}
      {children}
      <span className="sr-only"> {opensInNewTab}</span>
    </a>
  );
}

/** A prova do projeto: código no GitHub (sempre) e o site publicado, quando existe. */
export function ProjectLinks({ links, labels, opensInNewTab, className }: ProjectLinksProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      <CardLink
        href={links.code}
        icon={<GitHubIcon className="size-4" />}
        opensInNewTab={opensInNewTab}
      >
        {labels.code}
      </CardLink>
      {links.demo ? (
        <CardLink
          href={links.demo}
          icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
          opensInNewTab={opensInNewTab}
        >
          {labels.demo}
        </CardLink>
      ) : null}
    </div>
  );
}
