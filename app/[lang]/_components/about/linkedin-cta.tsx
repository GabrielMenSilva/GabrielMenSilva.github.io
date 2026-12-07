import { PROFILE } from "@/content/profile";
import { cn } from "@/lib/utils";

import { LinkedInIcon } from "../brand-icons";

type LinkedInCtaProps = {
  label: string;
  /** Sufixo lido por leitores de tela: o link abre em nova aba. */
  opensInNewTab: string;
};

/**
 * Ação principal do Sobre. Só CSS (Server Component):
 * - atrás, um halo violeta que "respira" devagar (o único movimento sem interação da seção);
 * - hover/foco: sobe 2px, cresce 3%, um reflexo atravessa o botão e o ícone dá um giro curto;
 * - clique: afunda. Todo movimento é `motion-safe:`; com movimento reduzido sobra a troca de cor.
 */
export function LinkedInCta({ label, opensInNewTab }: LinkedInCtaProps) {
  return (
    <span className="relative inline-flex w-full sm:w-auto">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-lg bg-primary/40 opacity-50 blur-md motion-safe:animate-cta-halo"
      />
      <a
        href={PROFILE.links.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "group relative isolate inline-flex h-12 w-full items-center justify-center gap-2.5 overflow-hidden rounded-md bg-primary px-7 font-semibold text-primary-foreground shadow-glow sm:w-auto",
          "outline-none focus-visible:ring-2 focus-visible:ring-glow focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "transition-[translate,scale,background-color] duration-200 ease-button hover:bg-primary-hover focus-visible:bg-primary-hover",
          "motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-103",
          "motion-safe:focus-visible:-translate-y-0.5 motion-safe:focus-visible:scale-103",
          "motion-safe:active:translate-y-0 motion-safe:active:scale-98",
          "before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-1/2 before:opacity-0",
          "before:bg-linear-to-r before:from-transparent before:via-button-shine before:to-transparent",
          "motion-safe:hover:before:animate-button-shine motion-safe:hover:before:opacity-100",
          "motion-safe:focus-visible:before:animate-button-shine motion-safe:focus-visible:before:opacity-100",
        )}
      >
        <LinkedInIcon className="relative size-5 transition-transform duration-300 ease-button motion-safe:group-hover:scale-115 motion-safe:group-hover:-rotate-12 motion-safe:group-focus-visible:scale-115 motion-safe:group-focus-visible:-rotate-12" />
        <span className="relative">{label}</span>
        <span className="sr-only"> {opensInNewTab}</span>
      </a>
    </span>
  );
}
