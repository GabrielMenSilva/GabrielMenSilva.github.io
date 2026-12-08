import { shouldAnimate, type MotionState } from "./motion";
import { getSceneQuality, isLowPowerDevice } from "./quality";

const ANIMATABLE: MotionState = {
  prefersReducedMotion: false,
  isPaused: false,
  isInView: true,
  isPageVisible: true,
};

describe("shouldAnimate", () => {
  it("anima quando nada pede para parar", () => {
    expect(shouldAnimate(ANIMATABLE)).toBe(true);
  });

  it.each<[string, Partial<MotionState>]>([
    ["prefers-reduced-motion", { prefersReducedMotion: true }],
    ["botão de pausa", { isPaused: true }],
    ["fora da tela", { isInView: false }],
    ["aba oculta", { isPageVisible: false }],
  ])("para com %s", (_reason, override) => {
    expect(shouldAnimate({ ...ANIMATABLE, ...override })).toBe(false);
  });

  it("movimento reduzido vence mesmo com tudo visível e sem pausa", () => {
    expect(shouldAnimate({ ...ANIMATABLE, prefersReducedMotion: true, isPaused: false })).toBe(
      false,
    );
  });
});

describe("qualidade da cena", () => {
  const desktop = { width: 1280, height: 736, devicePixelRatio: 2, hardwareConcurrency: 8 };

  it("detecta aparelho modesto por núcleos ou memória", () => {
    expect(isLowPowerDevice({ ...desktop, hardwareConcurrency: 4 })).toBe(true);
    expect(isLowPowerDevice({ ...desktop, deviceMemory: 2 })).toBe(true);
    expect(isLowPowerDevice(desktop)).toBe(false);
  });

  it("reduz densidade e resolução em aparelho modesto", () => {
    const strong = getSceneQuality(desktop, 360);
    const weak = getSceneQuality({ ...desktop, hardwareConcurrency: 2 }, 360);
    expect(weak.pointCount).toBeLessThan(strong.pointCount);
    expect(weak.starCount).toBeLessThanOrEqual(strong.starCount);
    expect(weak.pixelRatio).toBeLessThan(strong.pixelRatio);
  });

  it("limita a resolução do canvas em telas grandes com DPR alto", () => {
    const quality = getSceneQuality(
      { ...desktop, width: 2560, height: 1440, devicePixelRatio: 3 },
      600,
    );
    expect(2560 * 1440 * quality.pixelRatio ** 2).toBeLessThanOrEqual(2_500_000 * 1.01);
  });
});
