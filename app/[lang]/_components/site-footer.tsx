import { ArrowUp } from "lucide-react";

import type { Dictionary } from "@/content/schema";
import { PROFILE } from "@/content/profile";

import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { SECTION_IDS } from "./nav-items";

type SiteFooterProps = {
  footer: Dictionary["footer"];
  ui: Dictionary["ui"];
};

/** Faixa final na cor de rodapé do portfólio v1 (#42016D). */
export function SiteFooter({ footer, ui }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="mx-auto flex max-w-page flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="space-y-1 text-sm">
          <p className="font-semibold">{footer.tagline}</p>
          <p className="text-footer-muted">
            © {year} {PROFILE.name}. {footer.rights}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`LinkedIn ${ui.opensInNewTab}`}
            className="flex size-11 items-center justify-center rounded-md transition-colors hover:bg-white/10"
          >
            <LinkedInIcon className="size-5" />
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub ${ui.opensInNewTab}`}
            className="flex size-11 items-center justify-center rounded-md transition-colors hover:bg-white/10"
          >
            <GitHubIcon className="size-5" />
          </a>
          <a
            href={`#${SECTION_IDS.hero}`}
            className="ml-2 inline-flex h-11 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors hover:bg-white/10"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
            {ui.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
