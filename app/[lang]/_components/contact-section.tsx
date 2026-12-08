import { ArrowDown, ArrowUpRight, FileText, Mail } from "lucide-react";
import type { ReactNode } from "react";

import type { Dictionary } from "@/content/schema";
import { PROFILE } from "@/content/profile";
import { withBasePath } from "@/lib/paths";
import { cn } from "@/lib/utils";

import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { SECTION_IDS } from "./nav-items";
import { Section, sectionHeadingId } from "./section";

type ContactSectionProps = {
  contact: Dictionary["contact"];
  opensInNewTab: string;
  /** Se o PDF do currículo existe (ver lib/resume.ts); sem ele, o botão não aparece. */
  hasResume: boolean;
};

type ChannelLinkProps = {
  href: string;
  icon: ReactNode;
  label: string;
  trailingIcon: ReactNode;
  /** Atributos extras: nova aba (links externos) ou download (PDF). */
  isExternal?: boolean;
  downloadName?: string;
  opensInNewTab: string;
};

/** Botão principal (e-mail): mesmo movimento dos botões do hero e do Sobre. */
const EMAIL_BUTTON_CLASS = cn(
  "group relative isolate inline-flex h-14 items-center justify-center gap-3 overflow-hidden rounded-md bg-primary px-8 text-lead font-bold text-primary-foreground shadow-glow",
  "outline-none focus-visible:ring-2 focus-visible:ring-glow focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "transition-[translate,scale,background-color] duration-200 ease-button hover:bg-primary-hover focus-visible:bg-primary-hover",
  "motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-103 motion-safe:active:translate-y-0 motion-safe:active:scale-98",
  "before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-1/2 before:opacity-0",
  "before:bg-linear-to-r before:from-transparent before:via-button-shine before:to-transparent",
  "motion-safe:hover:before:animate-button-shine motion-safe:hover:before:opacity-100",
);

/** Canal secundário (LinkedIn, GitHub, currículo): pílula com ícone. */
function ChannelLink({
  href,
  icon,
  label,
  trailingIcon,
  isExternal = false,
  downloadName,
  opensInNewTab,
}: ChannelLinkProps) {
  return (
    <li>
      <a
        href={href}
        download={downloadName}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className={cn(
          "group inline-flex min-h-12 items-center gap-2.5 rounded-full border border-border bg-tile px-5 font-semibold",
          "outline-none focus-visible:ring-2 focus-visible:ring-glow focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "transition-[translate,border-color,background-color] duration-200 ease-button",
          "hover:border-violet-light hover:bg-button-secondary-hover motion-safe:hover:-translate-y-0.5",
        )}
      >
        <span className="text-violet-light">{icon}</span>
        {label}
        <span className="text-muted-foreground transition-transform duration-200 group-hover:text-foreground motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
          {trailingIcon}
        </span>
        {isExternal ? <span className="sr-only"> {opensInNewTab}</span> : null}
      </a>
    </li>
  );
}

/**
 * Contato centralizado: a frase grande como título, uma linha de apoio, o e-mail como ação
 * principal (com o endereço visível embaixo) e, por fim, os outros canais em pílulas.
 * Uma nebulosa violeta discreta atrás dá profundidade. Sem formulário e sem telefone.
 */
export function ContactSection({ contact, opensInNewTab, hasResume }: ContactSectionProps) {
  const iconClass = "size-5";
  const trailingClass = "size-4";

  return (
    <Section
      id={SECTION_IDS.contact}
      title={contact.marquee}
      hasOwnHeading
      className="relative isolate text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto aspect-square max-w-2xl -translate-y-1/2 rounded-full opacity-70 blur-3xl bg-nebula"
      />

      <h2
        id={sectionHeadingId(SECTION_IDS.contact)}
        className="mx-auto max-w-4xl text-hero font-extrabold text-balance font-stretch-expanded"
      >
        {contact.marquee}
      </h2>
      <p className="mx-auto mt-6 max-w-copy text-lead text-pretty text-muted-foreground">
        {contact.text}
      </p>

      <div className="mt-12 flex flex-col items-center gap-3">
        <a href={`mailto:${PROFILE.email}`} className={EMAIL_BUTTON_CLASS}>
          <Mail className="relative size-5" aria-hidden="true" />
          <span className="relative">{contact.emailLabel}</span>
        </a>
        <p className="text-label text-muted-foreground select-all">{PROFILE.email}</p>
      </div>

      <ul className="mt-10 flex flex-wrap justify-center gap-3">
        <ChannelLink
          href={PROFILE.links.linkedin}
          icon={<LinkedInIcon className={iconClass} />}
          label={contact.linkedinLabel}
          trailingIcon={<ArrowUpRight className={trailingClass} aria-hidden="true" />}
          isExternal
          opensInNewTab={opensInNewTab}
        />
        <ChannelLink
          href={PROFILE.links.github}
          icon={<GitHubIcon className={iconClass} />}
          label={contact.githubLabel}
          trailingIcon={<ArrowUpRight className={trailingClass} aria-hidden="true" />}
          isExternal
          opensInNewTab={opensInNewTab}
        />
        {hasResume ? (
          <ChannelLink
            href={withBasePath(PROFILE.resumePath)}
            icon={<FileText className={iconClass} aria-hidden="true" />}
            label={contact.resumeLabel}
            trailingIcon={<ArrowDown className={trailingClass} aria-hidden="true" />}
            downloadName={PROFILE.resumeDownloadName}
            opensInNewTab={opensInNewTab}
          />
        ) : null}
      </ul>
    </Section>
  );
}
