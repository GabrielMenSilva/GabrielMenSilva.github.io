import { CodeXml } from "lucide-react";
import Image from "next/image";

import { PROFILE } from "@/content/profile";
import { withBasePath } from "@/lib/paths";
import { cn } from "@/lib/utils";

/**
 * Fato já pronto para publicar (sem marcadores [PREENCHER]). Quem limpa é o servidor: assim o
 * código dos marcadores não entra no JavaScript do cliente.
 */
export type BadgeFact = { label: string; value: string };

/** Larguras em que a foto do crachá aparece, para o navegador escolher o tamanho certo. */
const PHOTO_SIZES = "(min-width: 1024px) 18rem, (min-width: 768px) 16rem, 14rem";

/** "GM" em binário: a faixa da base conversa com o planeta de zeros e uns do hero. */
const BINARY_INITIALS = "01000111 01001101";

/** Endereço do GitHub sem o protocolo, como num cartão impresso. */
const GITHUB_HANDLE = PROFILE.links.github.replace(/^https?:\/\//, "");

/** Fundo, borda e sombra comuns às duas faces. */
const FACE_CLASS =
  "flex flex-col overflow-hidden rounded-lg bg-linear-to-b from-accent via-card to-card text-card-foreground shadow-badge backface-hidden";

/** Fenda onde o clipe da fita prende o cartão. */
function BadgeSlot() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto mt-4 h-2 w-12 shrink-0 rounded-full bg-background ring-1 ring-glow/25"
    />
  );
}

function BadgeBrand({ className }: { className?: string }) {
  const [firstName, ...restOfName] = PROFILE.shortName.split(" ");
  return (
    <p
      translate="no"
      className={cn(
        "flex items-center justify-center gap-2 font-extrabold tracking-tight",
        className,
      )}
    >
      <CodeXml className="size-5 text-violet-light" strokeWidth={2.5} aria-hidden="true" />
      <span>
        {firstName}{" "}
        <span className="bg-linear-to-r from-violet-light to-glow bg-clip-text text-transparent">
          {restOfName.join(" ")}
        </span>
      </span>
    </p>
  );
}

function BinaryStrip() {
  return (
    <p
      aria-hidden="true"
      className="mt-auto bg-primary py-2 text-center font-mono text-micro tracking-[0.3em] text-primary-foreground/80"
    >
      {BINARY_INITIALS}
    </p>
  );
}

type BadgeFrontProps = {
  photoAlt: string;
  role: string;
};

/** Frente: marca, foto, nome e cargo. É o lado lido pelos leitores de tela. */
export function BadgeFront({ photoAlt, role }: BadgeFrontProps) {
  return (
    <div className={cn(FACE_CLASS, "relative")}>
      <BadgeSlot />
      <BadgeBrand className="mt-3 text-label" />

      <div className="mx-5 mt-4 overflow-hidden rounded-md ring-1 ring-glow/30">
        <Image
          src={withBasePath(PROFILE.photo.src)}
          alt={photoAlt}
          width={PROFILE.photo.width}
          height={PROFILE.photo.height}
          sizes={PHOTO_SIZES}
          draggable={false}
          className="aspect-square w-full object-cover"
        />
      </div>

      <p className="mt-5 px-5 text-center text-lead font-extrabold text-balance font-stretch-expanded">
        {PROFILE.name}
      </p>
      <p className="mt-1 mb-5 px-5 text-center font-mono text-label font-semibold text-brand">
        {role}
      </p>

      <BinaryStrip />

      {/* Reflexo que segue o ponteiro (só decoração; a força vem de --badge-glare-opacity). */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-badge-glare" />
    </div>
  );
}

type BadgeBackProps = {
  facts: BadgeFact[];
};

/**
 * Verso: marca grande, os mesmos fatos da seção e o GitHub. Repete o que já está ao lado,
 * por isso fica escondido dos leitores de tela.
 */
export function BadgeBack({ facts }: BadgeBackProps) {
  return (
    <div aria-hidden="true" className={cn(FACE_CLASS, "absolute inset-0 rotate-y-180")}>
      <BadgeSlot />
      <div className="flex flex-1 flex-col justify-center px-6">
        <BadgeBrand className="text-lead" />

        <dl className="mt-8 space-y-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-micro tracking-widest text-muted-foreground uppercase">
                {fact.label}
              </dt>
              <dd className="mt-1 text-label font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 font-mono text-micro text-brand">{GITHUB_HANDLE}</p>
      </div>
      <BinaryStrip />
    </div>
  );
}
