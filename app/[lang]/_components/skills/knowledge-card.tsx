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
  "absolute inset-0 flex flex-col rounded-nav-item border bg-tile p-3 backface-hidden sm:p-4 transition-colors duration-250 ease-button";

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
    <li className="h-skill-card perspective-midrange xl:h-skill-card-wide">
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
          {/* Frente: ícone no canto e o nome embaixo, alinhados à esquerda. */}
          <span
            className={cn(
              FACE_CLASS,
              "justify-between border-border group-hover:border-violet-light",
            )}
          >
            <KnowledgeIcon id={id} className="size-6 text-violet-light" />
            <span
              id={nameId}
              className="text-label font-semibold text-balance sm:text-body sm:leading-snug"
            >
              {name}
            </span>
          </span>

          {/* Verso: só a explicação (o nome já estava na frente, no mesmo lugar). */}
          <span
            aria-hidden={!isOpen}
            className={cn(FACE_CLASS, "rotate-y-180 border-violet-light")}
          >
            <span id={descriptionId} className="text-label text-pretty text-card-foreground">
              {description}
            </span>
          </span>
        </span>
      </button>
    </li>
  );
}
