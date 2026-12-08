/** Coluna de bits que "escorre" dentro da cápsula (duplicada para o loop não ter emenda). */
const BIT_COLUMN = ["1", "0", "1", "1", "0", "0", "1", "0"];

type ScrollCueProps = {
  /** Âncora de destino (ex.: "#sobre"). */
  href: `#${string}`;
  label: string;
};

/**
 * Chamada para rolar: pílula sólida (legível sobre o planeta) com uma cápsula de dígitos
 * descendo, ligada ao tema binário. Com movimento reduzido os dígitos ficam parados.
 */
export function ScrollCue({ href, label }: ScrollCueProps) {
  const bits = [...BIT_COLUMN, ...BIT_COLUMN];

  return (
    <a
      href={href}
      className="group absolute bottom-safe left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-3 rounded-full border border-border bg-background py-1.5 pr-4 pl-1.5 text-sm font-medium whitespace-nowrap text-foreground transition-colors hover:border-glow"
    >
      <span
        aria-hidden="true"
        className="relative h-8 w-6 overflow-hidden rounded-full bg-secondary"
      >
        <span className="absolute inset-0 mask-fade-y">
          <span className="absolute inset-x-0 top-0 flex flex-col items-center text-micro font-semibold text-glow motion-safe:animate-bit-stream">
            {bits.map((bit, index) => (
              <span key={index}>{bit}</span>
            ))}
          </span>
        </span>
      </span>
      {label}
    </a>
  );
}
