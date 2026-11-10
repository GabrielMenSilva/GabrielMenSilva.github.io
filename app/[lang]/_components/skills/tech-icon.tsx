import type { SimpleIcon } from "simple-icons";

type TechIconProps = {
  icon: SimpleIcon;
  className?: string;
};

/** Ícone de marca (Simple Icons, viewBox 24×24) em cor única, herdada do texto. Decorativo. */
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
