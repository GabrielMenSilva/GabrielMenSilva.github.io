"use client";

import { type PointerEvent, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { KnowledgeIcon } from "./knowledge-icons";

type KnowledgeCardProps = {
  /** Escolhe o ícone (ver knowledge-icons.ts). */
  id: string;
  name: string;
  description: string;
};

/** As duas faces ocupam o mesmo lugar; o card tem altura fixa para caber a explicação. */
const FACE_CLASS =
  "absolute inset-0 flex flex-col rounded-nav-item border p-3 backface-hidden sm:p-4 transition-[border-color,box-shadow] duration-250 ease-button";

/** Só o mouse vira o card ao passar por cima; toque e caneta continuam virando ao tocar. */
function isMouse(event: PointerEvent<HTMLButtonElement>) {
  return event.pointerType === "mouse";
}

/**
 * Card de competência. Frente: ícone e nome. Verso: a explicação.
 * Com mouse, vira ao passar por cima e desvira ao sair. No toque e no teclado (Enter/Espaço),
 * vira e desvira ao clicar. É um único <button>: o nome é sempre o rótulo, `aria-expanded` diz
 * se está virado e, virado, a explicação vira a descrição do botão (leitores de tela leem ao
 * focar). Com movimento reduzido troca de face sem girar.
 */
export function KnowledgeCard({ id, name, description }: KnowledgeCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const nameId = useId();
  const descriptionId = useId();
  /** O clique que vem do mouse não desvira: quem usa mouse já viu o verso ao passar por cima. */
  const isMouseClick = useRef(false);

  function handlePointerEnter(event: PointerEvent<HTMLButtonElement>) {
    if (isMouse(event)) setIsOpen(true);
  }

  function handlePointerLeave(event: PointerEvent<HTMLButtonElement>) {
    if (!isMouse(event)) return;
    setIsOpen(false);
    // Apertou e soltou fora: não houve clique, e o próximo Enter do teclado não pode ser ignorado.
    isMouseClick.current = false;
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    isMouseClick.current = isMouse(event);
  }

  function handleClick() {
    if (isMouseClick.current) {
      isMouseClick.current = false;
      return;
    }
    setIsOpen((open) => !open);
  }

  return (
    <li className="h-skill-card perspective-midrange">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-labelledby={nameId}
        aria-describedby={isOpen ? descriptionId : undefined}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
        className="group relative size-full rounded-nav-item text-left outline-none focus-visible:ring-2 focus-visible:ring-glow focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <span
          className={cn(
            "relative block size-full transition-transform duration-500 ease-button transform-3d motion-reduce:transition-none",
            isOpen && "rotate-y-180",
          )}
        >
          {/* Frente: ícone grande e o nome embaixo. */}
          <span
            className={cn(
              FACE_CLASS,
              "items-center justify-center gap-4 border-border bg-tile text-center",
              "group-hover:border-violet-light motion-safe:group-hover:shadow-tile-glow",
            )}
          >
            <span
              aria-hidden="true"
              className="grid size-14 place-items-center rounded-lg bg-accent text-violet-light"
            >
              <KnowledgeIcon id={id} className="size-7 motion-safe:group-hover:animate-tech-pop" />
            </span>
            <span id={nameId} className="text-label font-semibold text-balance">
              {name}
            </span>
          </span>

          {/* Verso: o nome pequeno no topo e a explicação. */}
          <span
            aria-hidden={!isOpen}
            className={cn(
              FACE_CLASS,
              "rotate-y-180 gap-1.5 border-violet-light/60 bg-linear-to-b from-accent to-tile",
            )}
          >
            <span className="flex items-start gap-2 text-label font-semibold text-brand">
              <KnowledgeIcon id={id} className="mt-0.5 size-4 shrink-0" />
              <span className="line-clamp-3">{name}</span>
            </span>
            <span id={descriptionId} className="text-label text-pretty text-card-foreground">
              {description}
            </span>
          </span>
        </span>
      </button>
    </li>
  );
}
