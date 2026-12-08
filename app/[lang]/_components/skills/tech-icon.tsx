import type { TechnologyIcon } from "@/content/technologies";

type TechIconProps = {
  icon: TechnologyIcon;
  className?: string;
};

/**
 * Logo de tecnologia já colorido: cada parte do desenho traz a sua classe fill-tech-*
 * (tokens do tema). Decorativo: o nome da tecnologia fica em texto ao lado.
 */
export function TechIcon({ icon, className }: TechIconProps) {
  return (
    <svg viewBox={icon.viewBox} aria-hidden="true" focusable="false" className={className}>
      <g transform={icon.transform}>
        {icon.paths.map((path) => (
          <path key={path.d.slice(0, 24)} d={path.d} className={path.className} />
        ))}
      </g>
    </svg>
  );
}
