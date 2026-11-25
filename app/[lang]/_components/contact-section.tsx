import { ArrowDown, ArrowUpRight, FileText, Mail } from "lucide-react";
import type { ReactNode } from "react";

import type { Dictionary } from "@/content/schema";
import { PROFILE } from "@/content/profile";
import { withBasePath } from "@/lib/paths";

import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { SECTION_IDS } from "./nav-items";
import { Section, sectionHeadingId } from "./section";

type ContactSectionProps = {
  contact: Dictionary["contact"];
  opensInNewTab: string;
  /** Se o PDF do currículo existe (ver lib/resume.ts); sem ele, a linha não aparece. */
  hasResume: boolean;
};

type ContactRowProps = {
  href: string;
  icon: ReactNode;
  label: string;
  /** Endereço ou nome do arquivo, mostrado à direita. */
  detail: string;
  trailingIcon: ReactNode;
  /** Atributos extras: nova aba (links externos) ou download (PDF). */
  isExternal?: boolean;
  downloadName?: string;
  opensInNewTab: string;
};

const LINKEDIN_HANDLE = PROFILE.links.linkedin.replace(/^https:\/\/www\./, "").replace(/\/$/, "");
const GITHUB_HANDLE = PROFILE.links.github.replace(/^https:\/\//, "");

/** Uma linha inteira clicável: canal à esquerda, endereço à direita. */
function ContactRow({
  href,
  icon,
  label,
  detail,
  trailingIcon,
  isExternal = false,
  downloadName,
  opensInNewTab,
}: ContactRowProps) {
  return (
    <li>
      <a
        href={href}
        download={downloadName}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="group flex min-h-16 items-center gap-4 py-4 transition-colors hover:text-brand"
      >
        <span className="text-muted-foreground group-hover:text-brand">{icon}</span>
        <span className="text-lead font-bold">{label}</span>
        <span className="ml-auto hidden truncate text-muted-foreground sm:block">{detail}</span>
        <span className="text-muted-foreground group-hover:text-brand max-sm:ml-auto">
          {trailingIcon}
        </span>
        {isExternal ? <span className="sr-only"> {opensInNewTab}</span> : null}
      </a>
    </li>
  );
}

/**
 * Contato: a frase como título e uma linha por canal (e-mail, LinkedIn, GitHub e, quando
 * existir, o currículo). Sem formulário e sem telefone.
 */
export function ContactSection({ contact, opensInNewTab, hasResume }: ContactSectionProps) {
  const iconClass = "size-5";
  const trailingClass = "size-5";

  return (
    <Section id={SECTION_IDS.contact} title={contact.marquee} hasOwnHeading>
      <h2
        id={sectionHeadingId(SECTION_IDS.contact)}
        className="text-hero font-extrabold text-balance font-stretch-expanded"
      >
        {contact.marquee}
      </h2>
      <p className="mt-6 max-w-copy text-lead text-pretty text-muted-foreground">{contact.text}</p>

      <ul className="mt-12 max-w-3xl divide-y divide-border border-y border-border">
        <ContactRow
          href={`mailto:${PROFILE.email}`}
          icon={<Mail className={iconClass} aria-hidden="true" />}
          label={contact.emailLabel}
          detail={PROFILE.email}
          trailingIcon={<ArrowUpRight className={trailingClass} aria-hidden="true" />}
          opensInNewTab={opensInNewTab}
        />
        <ContactRow
          href={PROFILE.links.linkedin}
          icon={<LinkedInIcon className={iconClass} />}
          label={contact.linkedinLabel}
          detail={LINKEDIN_HANDLE}
          trailingIcon={<ArrowUpRight className={trailingClass} aria-hidden="true" />}
          isExternal
          opensInNewTab={opensInNewTab}
        />
        <ContactRow
          href={PROFILE.links.github}
          icon={<GitHubIcon className={iconClass} />}
          label={contact.githubLabel}
          detail={GITHUB_HANDLE}
          trailingIcon={<ArrowUpRight className={trailingClass} aria-hidden="true" />}
          isExternal
          opensInNewTab={opensInNewTab}
        />
        {hasResume ? (
          <ContactRow
            href={withBasePath(PROFILE.resumePath)}
            icon={<FileText className={iconClass} aria-hidden="true" />}
            label={contact.resumeLabel}
            detail="PDF"
            trailingIcon={<ArrowDown className={trailingClass} aria-hidden="true" />}
            downloadName={PROFILE.resumeDownloadName}
            opensInNewTab={opensInNewTab}
          />
        ) : null}
      </ul>
    </Section>
  );
}
