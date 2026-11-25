import type { TechnologyIcon } from "@/content/technologies";

type TechIconProps = {
  icon: TechnologyIcon;
  className?: string;
};

/** Grade padrão dos ícones do Simple Icons. */
const SIMPLE_ICONS_VIEW_BOX = "0 0 24 24";

/** Logo de tecnologia preenchido, em cor única herdada do texto. Decorativo (aria-hidden). */
export function TechIcon({ icon, className }: TechIconProps) {
  return (
    <svg
      viewBox={icon.viewBox ?? SIMPLE_ICONS_VIEW_BOX}
      aria-hidden="true"
      focusable="false"
      fill="currentColor"
      className={className}
    >
      <path d={icon.path} />
    </svg>
  );
}
