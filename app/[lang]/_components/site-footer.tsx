import { ArrowUp } from "lucide-react";
import type { ReactNode } from "react";

import type { Dictionary } from "@/content/schema";
import { PROFILE } from "@/content/profile";
import { cn } from "@/lib/utils";

import { Brand } from "./brand";
import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { SECTION_IDS } from "./nav-items";

type SiteFooterProps = {
  footer: Dictionary["footer"];
  ui: Dictionary["ui"];
};

type IconLinkProps = {
  href: string;
  label: string;
  children: ReactNode;
};

/** Mesmo foco e hover dos botões da barra de navegação. */
const NAV_BUTTON_CLASS =
  "flex size-11 items-center justify-center rounded-md text-nav-foreground outline-none transition-colors hover:bg-nav-active focus-visible:ring-2 focus-visible:ring-glow";

function IconLink({ href, label, children }: IconLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={NAV_BUTTON_CLASS}
    >
      {children}
    </a>
  );
}

/**
 * Rodapé no mesmo desenho da barra de navegação: vidro violeta escuro, borda fina e a linha de
 * brilho percorrendo a borda (aqui em cima). À esquerda, a marca e os créditos em mono; à
 * direita, LinkedIn, GitHub e "Voltar ao topo" com o sublinhado em degradê dos links da barra.
 */
export function SiteFooter({ footer, ui }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      className={cn(
        "relative overflow-hidden border-t border-nav-border bg-nav-glass text-nav-foreground",
        "after:pointer-events-none after:absolute after:top-0 after:left-0 after:h-px after:w-3/10 after:animate-nav-sheen after:bg-linear-to-r after:from-transparent after:via-violet-light after:to-transparent after:shadow-nav-sheen after:will-change-transform",
        "motion-reduce:after:hidden",
      )}
    >
      <div className="flex flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 2xl:px-12">
        <div className="min-w-0 space-y-2">
          <Brand />
          <p className="font-mono text-label text-nav-muted">{footer.tagline}</p>
          <p className="font-mono text-label text-nav-muted">
            © {year} {PROFILE.name}. {footer.rights}
          </p>
        </div>

        <div className="flex items-center gap-1 lg:gap-2">
          <IconLink href={PROFILE.links.linkedin} label={`LinkedIn ${ui.opensInNewTab}`}>
            <LinkedInIcon className="size-5" />
          </IconLink>
          <IconLink href={PROFILE.links.github} label={`GitHub ${ui.opensInNewTab}`}>
            <GitHubIcon className="size-5" />
          </IconLink>
          <a
            href={`#${SECTION_IDS.hero}`}
            className="group ml-2 flex h-11 items-center gap-2 rounded-md px-3.5 text-label font-medium text-nav-foreground outline-none focus-visible:ring-2 focus-visible:ring-glow xl:text-base"
          >
            <ArrowUp
              className="size-4 text-violet-light transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            <span
              className={cn(
                "relative py-1",
                "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-linear-to-r after:from-violet-light after:to-glow after:shadow-nav-underline after:transition-[width] after:duration-400",
                "group-hover:after:w-full group-focus-visible:after:w-full motion-reduce:after:transition-none",
              )}
            >
              {ui.backToTop}
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
