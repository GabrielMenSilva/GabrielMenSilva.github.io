import type { TechnologyIcon } from "@/content/technologies";

type TechIconProps = {
  icon: TechnologyIcon;
  className?: string;
};

/** Ícone de tecnologia (viewBox 24×24, preenchido) em cor única, herdada do texto. Decorativo. */
export function TechIcon({ icon, className }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="currentColor"
      className={className}
    >
      <path d={icon.path} />
    </svg>
  );
}
