"use client";

import { useEffect, useRef } from "react";

import { useInView } from "@/hooks/use-in-view";
import { usePageVisibility } from "@/hooks/use-page-visibility";
import { shouldAnimate } from "@/lib/globe/motion";
import type { DeviceProfile } from "@/lib/globe/quality";
import { createGlobeScene, type GlobeScene, type SceneColors } from "@/lib/globe/scene";

type GlobeCanvasProps = {
  /** Usuário pediu menos movimento: desenha um quadro estático. */
  prefersReducedMotion: boolean;
  /** Pausado pelo botão do hero. */
  isPaused: boolean;
};

type NavigatorWithMemory = Navigator & { deviceMemory?: number };

/** Lê os tokens --scene-* do CSS (a cena não tem cor fixa no código). */
function readSceneColors(element: Element): SceneColors {
  const style = getComputedStyle(element);
  const token = (name: string) => style.getPropertyValue(name).trim();
  return {
    land: token("--scene-land"),
    landGlow: token("--scene-land-glow"),
    ocean: token("--scene-ocean"),
    arc: token("--scene-arc"),
    hub: token("--scene-hub"),
    star: token("--scene-star"),
    planet: token("--scene-planet"),
    planetRim: token("--scene-planet-rim"),
    atmosphere: token("--scene-atmosphere"),
  };
}

function readDeviceProfile(canvas: HTMLCanvasElement): DeviceProfile {
  const { width, height } = canvas.getBoundingClientRect();
  const browserNavigator: NavigatorWithMemory = navigator;
  return {
    width,
    height,
    devicePixelRatio: window.devicePixelRatio || 1,
    hardwareConcurrency: browserNavigator.hardwareConcurrency,
    deviceMemory: browserNavigator.deviceMemory,
  };
}

/**
 * Canvas do globo binário. Carregado sob demanda (next/dynamic) para não pesar no primeiro paint.
 * Pausa fora da tela, com a aba oculta, pelo botão ou com movimento reduzido.
 */
export default function GlobeCanvas({ prefersReducedMotion, isPaused }: GlobeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<GlobeScene | null>(null);
  const isInView = useInView(canvasRef);
  const isPageVisible = usePageVisibility();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const scene = createGlobeScene(
      canvas,
      readSceneColors(canvas),
      getComputedStyle(canvas).fontFamily,
    );
    if (!scene) return;
    sceneRef.current = scene;

    const handleResize = () => scene.resize(readDeviceProfile(canvas));
    handleResize();
    const observer = new ResizeObserver(handleResize);
    observer.observe(canvas);
    canvas.dataset.ready = "";

    // Os dígitos são pré-renderizados com a fonte do site: refaz quando a Mona Sans carregar.
    let isMounted = true;
    document.fonts?.ready.then(() => {
      if (isMounted) handleResize();
    });

    return () => {
      isMounted = false;
      observer.disconnect();
      scene.destroy();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    if (shouldAnimate({ prefersReducedMotion, isPaused, isInView, isPageVisible })) {
      scene.start();
    } else {
      scene.stop();
      scene.renderFrame();
    }
  }, [prefersReducedMotion, isPaused, isInView, isPageVisible]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000 data-ready:opacity-100"
    />
  );
}
