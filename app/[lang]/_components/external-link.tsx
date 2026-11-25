import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
  /** Sufixo lido por leitores de tela ("abre em nova aba"). */
  opensInNewTab: string;
  className?: string;
};

/** Link para fora do site: nova aba, seta ↗ decorativa e aviso para leitores de tela. */
export function ExternalLink({ href, children, opensInNewTab, className }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-11 items-center gap-1 font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-brand",
        className,
      )}
    >
      {children}
      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      <span className="sr-only"> {opensInNewTab}</span>
    </a>
  );
}
