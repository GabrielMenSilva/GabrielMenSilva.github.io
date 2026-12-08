/** Escolhe densidade e resolução da cena conforme tela e capacidade do aparelho. */

export type DeviceProfile = {
  /** Largura e altura da área da cena, em px CSS. */
  width: number;
  height: number;
  devicePixelRatio: number;
  /** navigator.hardwareConcurrency (núcleos lógicos), se disponível. */
  hardwareConcurrency?: number;
  /** navigator.deviceMemory (GB), se disponível (só Chromium). */
  deviceMemory?: number;
};

export type GlobeLayout = {
  /** Centro e raio do globo em px CSS. */
  centerX: number;
  centerY: number;
  radius: number;
};

export type SceneQuality = {
  isLowPower: boolean;
  /** Pixel ratio efetivo do canvas (limitado). */
  pixelRatio: number;
  /** Quantidade de dígitos na esfera inteira (metade fica visível). */
  pointCount: number;
  /** Tamanho da fonte dos dígitos, em px CSS. */
  glyphSize: number;
  /** Desenha 1 a cada N dígitos de oceano (terra é sempre desenhada). */
  oceanStride: number;
  starCount: number;
};

const LOW_POWER_CORES = 4;
const LOW_POWER_MEMORY_GB = 4;
const MAX_PIXEL_RATIO = 2;
const LOW_POWER_MAX_PIXEL_RATIO = 1.25;
/** Em telas enormes o canvas pode ficar abaixo de 1x para caber no orçamento de pixels. */
const MIN_PIXEL_RATIO = 0.75;
/** Teto de pixels físicos do canvas (~ uma tela 1920×1080 a 1.2x). */
const MAX_CANVAS_PIXELS = 2_500_000;

/**
 * Distância alvo entre dígitos na superfície (px CSS), proporcional ao raio:
 * globos pequenos (celular) usam dígitos menores para o contorno dos continentes não se perder.
 */
const GLYPH_SPACING_PER_RADIUS = 0.042;
const MIN_GLYPH_SPACING = 11;
const MAX_GLYPH_SPACING = 15;
const LOW_POWER_EXTRA_SPACING = 3;
const MIN_POINTS = 900;
const MAX_POINTS = 7000;
const LOW_POWER_MAX_POINTS = 3200;
const GLYPH_SIZE_RATIO = 0.74;
const MIN_GLYPH_SIZE = 8;
const MAX_GLYPH_SIZE = 12;

/** Uma estrela a cada N px² de cena. */
const STAR_AREA = 4200;
const MIN_STARS = 70;
const MAX_STARS = 320;
const LOW_POWER_MAX_STARS = 160;

const DESKTOP_BREAKPOINT = 768;
/** Desktop: globo grande "nascendo" na metade de baixo, com o texto sobre o hemisfério norte. */
const DESKTOP_RADIUS_BY_HEIGHT = 0.5;
const DESKTOP_RADIUS_BY_WIDTH = 0.34;
const DESKTOP_CENTER_Y = 0.8;
/** Celular: globo maior que a tela (sangra nas laterais), mais para baixo, abaixo do texto. */
const MOBILE_RADIUS_BY_WIDTH = 0.62;
const MOBILE_RADIUS_BY_HEIGHT = 0.36;
const MOBILE_CENTER_Y = 0.74;
const HALF = 0.5;

/** Posição e tamanho do globo para uma área de cena. */
export function computeGlobeLayout(width: number, height: number): GlobeLayout {
  const isDesktop = width >= DESKTOP_BREAKPOINT;
  const radius = isDesktop
    ? Math.min(height * DESKTOP_RADIUS_BY_HEIGHT, width * DESKTOP_RADIUS_BY_WIDTH)
    : Math.min(width * MOBILE_RADIUS_BY_WIDTH, height * MOBILE_RADIUS_BY_HEIGHT);
  return {
    centerX: width * HALF,
    centerY: height * (isDesktop ? DESKTOP_CENTER_Y : MOBILE_CENTER_Y),
    radius,
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Aparelho modesto: poucos núcleos ou pouca memória. Ausência de dado = assume bom aparelho. */
export function isLowPowerDevice(profile: DeviceProfile): boolean {
  const cores = profile.hardwareConcurrency ?? Number.POSITIVE_INFINITY;
  const memory = profile.deviceMemory ?? Number.POSITIVE_INFINITY;
  return cores <= LOW_POWER_CORES || memory <= LOW_POWER_MEMORY_GB;
}

/** Calcula a qualidade da cena para um perfil de aparelho e um raio de globo. */
export function getSceneQuality(profile: DeviceProfile, radius: number): SceneQuality {
  const isLowPower = isLowPowerDevice(profile);

  const pixelRatioCap = isLowPower ? LOW_POWER_MAX_PIXEL_RATIO : MAX_PIXEL_RATIO;
  const budgetRatio = Math.sqrt(MAX_CANVAS_PIXELS / Math.max(1, profile.width * profile.height));
  const pixelRatio = Math.max(
    MIN_PIXEL_RATIO,
    Math.min(profile.devicePixelRatio, pixelRatioCap, budgetRatio),
  );

  const spacing =
    clamp(radius * GLYPH_SPACING_PER_RADIUS, MIN_GLYPH_SPACING, MAX_GLYPH_SPACING) +
    (isLowPower ? LOW_POWER_EXTRA_SPACING : 0);
  const sphereArea = 4 * Math.PI * radius * radius;
  const pointCount = Math.round(
    clamp(
      sphereArea / (spacing * spacing),
      MIN_POINTS,
      isLowPower ? LOW_POWER_MAX_POINTS : MAX_POINTS,
    ),
  );
  const effectiveSpacing = Math.sqrt(sphereArea / pointCount);

  const starCount = Math.round(
    clamp(
      (profile.width * profile.height) / STAR_AREA,
      MIN_STARS,
      isLowPower ? LOW_POWER_MAX_STARS : MAX_STARS,
    ),
  );

  return {
    isLowPower,
    pixelRatio,
    pointCount,
    glyphSize: clamp(effectiveSpacing * GLYPH_SIZE_RATIO, MIN_GLYPH_SIZE, MAX_GLYPH_SIZE),
    oceanStride: isLowPower ? 4 : 3,
    starCount,
  };
}
