import { CITIES, CONNECTIONS, HOME_CITY } from "./cities";
import {
  angleBetween,
  createCamera,
  fibonacciSphere,
  latLonToVector,
  projectPoint,
  slerp,
  toRadians,
  vectorToLatLon,
  type Projection,
} from "./geometry";
import { isLand } from "./land-mask";
import {
  computeGlobeLayout,
  getSceneQuality,
  type DeviceProfile,
  type GlobeLayout,
  type SceneQuality,
} from "./quality";

/** Cores da cena (hex), lidas dos tokens --scene-* do CSS. */
export type SceneColors = {
  land: string;
  landGlow: string;
  ocean: string;
  arc: string;
  hub: string;
  star: string;
  planet: string;
  planetRim: string;
  atmosphere: string;
};

export type GlobeScene = {
  /** Recalcula layout, densidade e resolução (chamar ao mudar o tamanho). */
  resize: (profile: DeviceProfile) => void;
  /** Inicia o loop com requestAnimationFrame (idempotente). */
  start: () => void;
  /** Para o loop mantendo o último quadro. */
  stop: () => void;
  /** Desenha o estado atual uma vez (quadro estático). */
  renderFrame: () => void;
  destroy: () => void;
};

// ── Câmera e movimento ──────────────────────────────────────────────
/** Inclinação real do eixo da Terra. */
const AXIAL_TILT_DEGREES = 23.4;
const CAMERA_ELEVATION_DEGREES = 14;
/** Uma volta a cada 60 s: lento o bastante para ler os continentes. */
const SPIN_DEGREES_PER_SECOND = 6;
/** Maior passo de tempo aceito (evita saltos ao voltar de uma aba oculta). */
const MAX_FRAME_SECONDS = 0.05;
const MILLISECONDS_PER_SECOND = 1000;

// ── Dígitos ─────────────────────────────────────────────────────────
const GLYPH_WEIGHT = 600;
const GLYPH_GLOW_RATIO = 0.7;
const LAND_MIN_ALPHA = 0.5;
const OCEAN_MAX_ALPHA = 0.2;
/** Perto da borda do disco os dígitos somem suavemente. */
const LIMB_FADE_DEPTH = 0.22;
/** Escala mínima do dígito na borda (efeito de esfera). */
const LIMB_MIN_SCALE = 0.55;
/** Fração dos dígitos que troca de valor por segundo ("dados vivos"). */
const BIT_FLIPS_PER_SECOND = 0.05;

// ── Planeta ─────────────────────────────────────────────────────────
const ATMOSPHERE_OUTER_RATIO = 1.32;
const ATMOSPHERE_INNER_RATIO = 0.94;
const ATMOSPHERE_ALPHA = 0.26;
const LIGHT_OFFSET_X = -0.35;
const LIGHT_OFFSET_Y = -0.42;
const LIGHT_INNER_RATIO = 0.05;
const PLANET_LIGHT_ALPHA = 0.55;
const PLANET_LIGHT_STOP = 0.65;
const RIM_ALPHA = 0.45;
const RIM_WIDTH = 1.25;

// ── Estrelas ────────────────────────────────────────────────────────
const STAR_SPEED = 0.12;
const STAR_MIN_DEPTH = 0.04;
const STAR_SPREAD = 1.25;
const STAR_FOCAL_RATIO = 0.42;
const STAR_MAX_SIZE = 2.8;
const STAR_MIN_SIZE = 0.7;
const STAR_ALPHA_GAIN = 1.6;
/** Brilho mínimo: estrelas distantes ainda aparecem como pontos finos. */
const STAR_MIN_ALPHA = 0.18;
/** Estrelas mais próximas que isso ganham um rastro (sensação de avanço). */
const STAR_STREAK_DEPTH = 0.4;
const STAR_STREAK_LENGTH = 0.05;
const STAR_STREAK_ALPHA = 0.5;

// ── Conexões ────────────────────────────────────────────────────────
const ARC_SAMPLES = 40;
const ARC_MIN_LIFT = 0.04;
const ARC_LIFT_PER_RADIAN = 0.09;
const ARC_BASE_ALPHA = 0.22;
const ARC_BASE_WIDTH = 1;
const ARC_PULSE_ALPHA = 0.95;
const ARC_PULSE_WIDTH = 1.8;
const PULSE_SPEED = 0.2;
const PULSE_LENGTH = 0.16;
const CITY_DOT_RADIUS = 2.2;
const HOME_DOT_RADIUS = 3.2;
const HOME_RING_PERIOD_SECONDS = 2.6;
const HOME_RING_MAX_RADIUS = 16;
const HOME_RING_WIDTH = 1.4;

const FULL_CIRCLE = Math.PI * 2;
const HEX_COLOR = /^#([0-9a-f]{6})$/i;
const HEX_RADIX = 16;
const RED_SHIFT = 16;
const GREEN_SHIFT = 8;
const CHANNEL_MASK = 0xff;

/** "#rrggbb" + alpha → "rgba(r, g, b, a)". */
export function hexToRgba(hex: string, alpha: number): string {
  const match = HEX_COLOR.exec(hex.trim());
  if (!match) return hex;
  const value = Number.parseInt(match[1], HEX_RADIX);
  const red = (value >> RED_SHIFT) & CHANNEL_MASK;
  const green = (value >> GREEN_SHIFT) & CHANNEL_MASK;
  const blue = value & CHANNEL_MASK;
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

type Sprite = { canvas: HTMLCanvasElement; size: number };

/** Pré-renderiza um dígito com brilho embutido (desenhar sprite é muito mais barato que fillText). */
function createGlyphSprite(
  character: string,
  fill: string,
  glow: string,
  fontSize: number,
  fontFamily: string,
  pixelRatio: number,
): Sprite {
  const glowBlur = fontSize * GLYPH_GLOW_RATIO;
  const size = Math.ceil(fontSize + glowBlur * 2);
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(size * pixelRatio);
  canvas.height = Math.ceil(size * pixelRatio);
  const context = canvas.getContext("2d");
  if (context) {
    context.scale(pixelRatio, pixelRatio);
    context.font = `${GLYPH_WEIGHT} ${fontSize}px ${fontFamily}`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.shadowColor = glow;
    context.shadowBlur = glowBlur;
    context.fillStyle = fill;
    context.fillText(character, size / 2, size / 2);
  }
  return { canvas, size };
}

/** Planeta + atmosfera + luz lateral num sprite estático (1 drawImage por quadro). */
function createPlanetSprite(radius: number, colors: SceneColors, pixelRatio: number): Sprite {
  const size = Math.ceil(radius * ATMOSPHERE_OUTER_RATIO * 2);
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(size * pixelRatio);
  canvas.height = Math.ceil(size * pixelRatio);
  const context = canvas.getContext("2d");
  if (!context) return { canvas, size };

  context.scale(pixelRatio, pixelRatio);
  const center = size / 2;

  const atmosphere = context.createRadialGradient(
    center,
    center,
    radius * ATMOSPHERE_INNER_RATIO,
    center,
    center,
    radius * ATMOSPHERE_OUTER_RATIO,
  );
  atmosphere.addColorStop(0, hexToRgba(colors.atmosphere, ATMOSPHERE_ALPHA));
  atmosphere.addColorStop(1, hexToRgba(colors.atmosphere, 0));
  context.fillStyle = atmosphere;
  context.fillRect(0, 0, size, size);

  const body = context.createRadialGradient(
    center + radius * LIGHT_OFFSET_X,
    center + radius * LIGHT_OFFSET_Y,
    radius * LIGHT_INNER_RATIO,
    center,
    center,
    radius,
  );
  body.addColorStop(0, hexToRgba(colors.planetRim, PLANET_LIGHT_ALPHA));
  body.addColorStop(PLANET_LIGHT_STOP, colors.planet);
  body.addColorStop(1, colors.planet);
  context.beginPath();
  context.arc(center, center, radius, 0, FULL_CIRCLE);
  context.fillStyle = body;
  context.fill();

  context.lineWidth = RIM_WIDTH;
  context.strokeStyle = hexToRgba(colors.landGlow, RIM_ALPHA);
  context.stroke();

  return { canvas, size };
}

type Arc = { samples: Float32Array; offset: number };

function createArcs(): Arc[] {
  const cityById = new Map(CITIES.map((city) => [city.id, city]));
  return CONNECTIONS.flatMap(([fromId, toId], index) => {
    const from = cityById.get(fromId);
    const to = cityById.get(toId);
    if (!from || !to) return [];
    const start = latLonToVector(from.latitude, from.longitude);
    const end = latLonToVector(to.latitude, to.longitude);
    const lift = ARC_MIN_LIFT + angleBetween(start, end) * ARC_LIFT_PER_RADIAN;
    const samples = new Float32Array((ARC_SAMPLES + 1) * 3);
    for (let step = 0; step <= ARC_SAMPLES; step++) {
      const t = step / ARC_SAMPLES;
      const point = slerp(start, end, t);
      const altitude = 1 + lift * Math.sin(Math.PI * t);
      samples[step * 3] = point.x * altitude;
      samples[step * 3 + 1] = point.y * altitude;
      samples[step * 3 + 2] = point.z * altitude;
    }
    return [{ samples, offset: index / CONNECTIONS.length }];
  });
}

/**
 * Cria a cena do globo binário num canvas. Retorna null se o navegador não oferecer 2D.
 * Todo o estado mutável vive aqui dentro (fora do React) para o loop não causar re-render.
 */
export function createGlobeScene(
  canvas: HTMLCanvasElement,
  colors: SceneColors,
  fontFamily: string,
): GlobeScene | null {
  const context = canvas.getContext("2d");
  if (!context) return null;
  const ctx: CanvasRenderingContext2D = context;

  const roll = toRadians(AXIAL_TILT_DEGREES);
  const elevation = toRadians(CAMERA_ELEVATION_DEGREES);
  let spin = toRadians(-HOME_CITY.longitude);
  let sceneSeconds = 0;

  let width = 0;
  let height = 0;
  let layout: GlobeLayout = { centerX: 0, centerY: 0, radius: 0 };
  let quality: SceneQuality | null = null;

  let points: Float32Array = new Float32Array(0);
  let landFlags = new Uint8Array(0);
  let bits = new Uint8Array(0);
  let stars = new Float32Array(0);
  let glyphs: Sprite[][] = [];
  let planet: Sprite | null = null;
  const arcs = createArcs();
  const homeVector = latLonToVector(HOME_CITY.latitude, HOME_CITY.longitude);
  const cityVectors = CITIES.map((city) => latLonToVector(city.latitude, city.longitude));

  const projection: Projection = { x: 0, y: 0, depth: 0 };
  const arcXs = new Float32Array(ARC_SAMPLES + 1);
  const arcYs = new Float32Array(ARC_SAMPLES + 1);
  const arcVisible = new Uint8Array(ARC_SAMPLES + 1);

  let frameId = 0;
  let lastTimestamp = 0;
  let isRunning = false;

  function buildPoints(count: number) {
    points = fibonacciSphere(count);
    landFlags = new Uint8Array(count);
    bits = new Uint8Array(count);
    for (let index = 0; index < count; index++) {
      const { latitude, longitude } = vectorToLatLon({
        x: points[index * 3],
        y: points[index * 3 + 1],
        z: points[index * 3 + 2],
      });
      landFlags[index] = isLand(latitude, longitude) ? 1 : 0;
      bits[index] = Math.random() < 0.5 ? 0 : 1;
    }
  }

  function respawnStar(index: number, depth: number) {
    stars[index * 3] = (Math.random() * 2 - 1) * STAR_SPREAD;
    stars[index * 3 + 1] = (Math.random() * 2 - 1) * STAR_SPREAD;
    stars[index * 3 + 2] = depth;
  }

  function buildStars(count: number) {
    stars = new Float32Array(count * 3);
    for (let index = 0; index < count; index++) {
      respawnStar(index, STAR_MIN_DEPTH + Math.random() * (1 - STAR_MIN_DEPTH));
    }
  }

  function buildSprites(current: SceneQuality) {
    const make = (character: string, fill: string, glow: string) =>
      createGlyphSprite(character, fill, glow, current.glyphSize, fontFamily, current.pixelRatio);
    glyphs = [
      [make("0", colors.ocean, colors.ocean), make("1", colors.ocean, colors.ocean)],
      [make("0", colors.land, colors.landGlow), make("1", colors.land, colors.landGlow)],
    ];
    planet = createPlanetSprite(layout.radius, colors, current.pixelRatio);
  }

  function resize(profile: DeviceProfile) {
    width = profile.width;
    height = profile.height;
    layout = computeGlobeLayout(width, height);
    const next = getSceneQuality(profile, layout.radius);

    canvas.width = Math.round(width * next.pixelRatio);
    canvas.height = Math.round(height * next.pixelRatio);

    if (!quality || quality.pointCount !== next.pointCount) buildPoints(next.pointCount);
    if (!quality || quality.starCount !== next.starCount) buildStars(next.starCount);
    quality = next;
    buildSprites(next);
    if (!isRunning) renderFrame();
  }

  function updateStars(seconds: number) {
    const count = stars.length / 3;
    for (let index = 0; index < count; index++) {
      const depth = stars[index * 3 + 2] - STAR_SPEED * seconds;
      if (depth <= STAR_MIN_DEPTH) respawnStar(index, 1);
      else stars[index * 3 + 2] = depth;
    }
  }

  function flipBits(seconds: number) {
    const flips = Math.round(bits.length * BIT_FLIPS_PER_SECOND * seconds);
    for (let flip = 0; flip < flips; flip++) {
      const index = Math.floor(Math.random() * bits.length);
      bits[index] = bits[index] === 1 ? 0 : 1;
    }
  }

  function drawStars() {
    const focal = Math.max(width, height) * STAR_FOCAL_RATIO;
    const count = stars.length / 3;
    ctx.fillStyle = colors.star;
    ctx.strokeStyle = colors.star;
    for (let index = 0; index < count; index++) {
      const x = stars[index * 3];
      const y = stars[index * 3 + 1];
      const depth = stars[index * 3 + 2];
      const screenX = layout.centerX + (x / depth) * focal;
      const screenY = layout.centerY + (y / depth) * focal;
      if (screenX < 0 || screenX > width || screenY < 0 || screenY > height) {
        if (isRunning) respawnStar(index, 1);
        continue;
      }
      const nearness = 1 - depth;
      const size = STAR_MIN_SIZE + nearness * STAR_MAX_SIZE;
      ctx.globalAlpha = Math.min(1, STAR_MIN_ALPHA + nearness * STAR_ALPHA_GAIN);
      ctx.fillRect(screenX - size / 2, screenY - size / 2, size, size);

      if (depth < STAR_STREAK_DEPTH) {
        const trailDepth = depth + STAR_STREAK_LENGTH;
        ctx.globalAlpha *= STAR_STREAK_ALPHA;
        ctx.lineWidth = size / 2;
        ctx.beginPath();
        ctx.moveTo(
          layout.centerX + (x / trailDepth) * focal,
          layout.centerY + (y / trailDepth) * focal,
        );
        ctx.lineTo(screenX, screenY);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawGlobe(camera: ReturnType<typeof createCamera>) {
    if (!quality) return;
    const { centerX, centerY, radius } = layout;
    const oceanStride = quality.oceanStride;
    const count = bits.length;

    for (let index = 0; index < count; index++) {
      const isLandPoint = landFlags[index] === 1;
      if (!isLandPoint && index % oceanStride !== 0) continue;
      projectPoint(
        camera,
        points[index * 3],
        points[index * 3 + 1],
        points[index * 3 + 2],
        projection,
      );
      const depth = projection.depth;
      if (depth <= 0) continue;

      let alpha = isLandPoint
        ? LAND_MIN_ALPHA + (1 - LAND_MIN_ALPHA) * depth
        : OCEAN_MAX_ALPHA * depth;
      if (depth < LIMB_FADE_DEPTH) alpha *= depth / LIMB_FADE_DEPTH;
      const sprite = glyphs[isLandPoint ? 1 : 0][bits[index]];
      const size = sprite.size * (LIMB_MIN_SCALE + (1 - LIMB_MIN_SCALE) * depth);

      ctx.globalAlpha = alpha;
      ctx.drawImage(
        sprite.canvas,
        centerX + projection.x * radius - size / 2,
        centerY - projection.y * radius - size / 2,
        size,
        size,
      );
    }
    ctx.globalAlpha = 1;
  }

  function drawArcs(camera: ReturnType<typeof createCamera>) {
    const { centerX, centerY, radius } = layout;
    ctx.lineCap = "round";

    for (const arc of arcs) {
      for (let step = 0; step <= ARC_SAMPLES; step++) {
        projectPoint(
          camera,
          arc.samples[step * 3],
          arc.samples[step * 3 + 1],
          arc.samples[step * 3 + 2],
          projection,
        );
        arcXs[step] = centerX + projection.x * radius;
        arcYs[step] = centerY - projection.y * radius;
        // Visível se está no hemisfério da frente ou se projeta fora do disco (acima do horizonte).
        arcVisible[step] =
          projection.depth > 0 || projection.x * projection.x + projection.y * projection.y > 1
            ? 1
            : 0;
      }

      strokeArc(0, ARC_SAMPLES, hexToRgba(colors.arc, ARC_BASE_ALPHA), ARC_BASE_WIDTH);

      const head = (sceneSeconds * PULSE_SPEED + arc.offset) % (1 + PULSE_LENGTH);
      const fromStep = Math.max(0, Math.floor((head - PULSE_LENGTH) * ARC_SAMPLES));
      const toStep = Math.min(ARC_SAMPLES, Math.ceil(head * ARC_SAMPLES));
      if (toStep > fromStep) {
        strokeArc(fromStep, toStep, hexToRgba(colors.arc, ARC_PULSE_ALPHA), ARC_PULSE_WIDTH);
      }
    }
  }

  function strokeArc(fromStep: number, toStep: number, color: string, lineWidth: number) {
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    let isDrawing = false;
    for (let step = fromStep; step <= toStep; step++) {
      if (arcVisible[step] === 0) {
        isDrawing = false;
        continue;
      }
      if (isDrawing) ctx.lineTo(arcXs[step], arcYs[step]);
      else ctx.moveTo(arcXs[step], arcYs[step]);
      isDrawing = true;
    }
    ctx.stroke();
  }

  function drawCities(camera: ReturnType<typeof createCamera>) {
    const { centerX, centerY, radius } = layout;
    ctx.fillStyle = colors.hub;
    for (const vector of cityVectors) {
      projectPoint(camera, vector.x, vector.y, vector.z, projection);
      if (projection.depth <= 0) continue;
      const isHome =
        vector.x === homeVector.x && vector.y === homeVector.y && vector.z === homeVector.z;
      const x = centerX + projection.x * radius;
      const y = centerY - projection.y * radius;
      ctx.globalAlpha = Math.min(1, projection.depth / LIMB_FADE_DEPTH);
      ctx.beginPath();
      ctx.arc(x, y, isHome ? HOME_DOT_RADIUS : CITY_DOT_RADIUS, 0, FULL_CIRCLE);
      ctx.fill();

      if (isHome) {
        const phase = (sceneSeconds % HOME_RING_PERIOD_SECONDS) / HOME_RING_PERIOD_SECONDS;
        ctx.globalAlpha *= 1 - phase;
        ctx.strokeStyle = colors.hub;
        ctx.lineWidth = HOME_RING_WIDTH;
        ctx.beginPath();
        ctx.arc(x, y, HOME_DOT_RADIUS + phase * HOME_RING_MAX_RADIUS, 0, FULL_CIRCLE);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderFrame() {
    if (!quality || width === 0 || height === 0) return;
    ctx.setTransform(quality.pixelRatio, 0, 0, quality.pixelRatio, 0, 0);
    ctx.clearRect(0, 0, width, height);

    drawStars();
    if (planet) {
      ctx.drawImage(
        planet.canvas,
        layout.centerX - planet.size / 2,
        layout.centerY - planet.size / 2,
        planet.size,
        planet.size,
      );
    }
    const camera = createCamera(spin, elevation, roll);
    drawGlobe(camera);
    drawArcs(camera);
    drawCities(camera);
  }

  function tick(timestamp: number) {
    const seconds = Math.min(
      MAX_FRAME_SECONDS,
      (timestamp - lastTimestamp) / MILLISECONDS_PER_SECOND,
    );
    lastTimestamp = timestamp;
    sceneSeconds += seconds;
    spin += toRadians(SPIN_DEGREES_PER_SECOND) * seconds;
    updateStars(seconds);
    flipBits(seconds);
    renderFrame();
    frameId = requestAnimationFrame(tick);
  }

  return {
    resize,
    renderFrame,
    start() {
      if (isRunning) return;
      isRunning = true;
      lastTimestamp = performance.now();
      frameId = requestAnimationFrame(tick);
    },
    stop() {
      isRunning = false;
      cancelAnimationFrame(frameId);
    },
    destroy() {
      isRunning = false;
      cancelAnimationFrame(frameId);
      glyphs = [];
      planet = null;
    },
  };
}
