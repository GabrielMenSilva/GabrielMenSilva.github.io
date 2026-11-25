import { CodeXml } from "lucide-react";

import { PROFILE } from "@/content/profile";
import { cn } from "@/lib/utils";

import { SECTION_IDS } from "./nav-items";

type BrandProps = {
  className?: string;
};

/** Sobrenome destacado em violeta: "Gabriel" + "Men". */
const [FIRST_NAME, ...REST_OF_NAME] = PROFILE.shortName.split(" ");

/**
 * Marca da barra: ícone </> violeta + "Gabriel Men" (o "Men" em degradê violeta).
 * Leva ao início; o nome acessível é o nome completo, que contém o texto visível (WCAG 2.5.3).
 */
export function Brand({ className }: BrandProps) {
  return (
    <a
      href={`#${SECTION_IDS.hero}`}
      aria-label={PROFILE.name}
      translate="no"
      className={cn(
        "flex h-11 shrink-0 items-center gap-2 rounded-md text-lead font-extrabold tracking-tight text-nav-foreground",
        "outline-none focus-visible:ring-2 focus-visible:ring-glow",
        className,
      )}
    >
      <CodeXml className="size-6 text-violet-light" strokeWidth={2.5} aria-hidden="true" />
      <span>
        {FIRST_NAME}{" "}
        <span className="bg-linear-to-r from-violet-light to-glow bg-clip-text text-transparent">
          {REST_OF_NAME.join(" ")}
        </span>
      </span>
    </a>
  );
}
