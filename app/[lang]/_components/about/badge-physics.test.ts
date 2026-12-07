import {
  angleFromPivot,
  approach,
  dragAngle,
  limitsFromRoom,
  REST_STATE,
  stepSwing,
  SWING,
  tiltFromPointer,
  type SwingState,
} from "./badge-physics";

const FRAME = 1 / 60;

function simulate(state: SwingState, seconds: number): SwingState {
  let current = state;
  for (let elapsed = 0; elapsed < seconds; elapsed += FRAME) {
    current = stepSwing(current, FRAME);
  }
  return current;
}

describe("stepSwing", () => {
  it("fica parado quando já está em repouso", () => {
    expect(stepSwing(REST_STATE, FRAME)).toEqual(REST_STATE);
  });

  it("puxa o crachá de volta para o centro e o amortecimento o faz parar", () => {
    const released = { angle: 0.5, velocity: 0 };
    expect(stepSwing(released, FRAME).velocity).toBeLessThan(0);

    const later = simulate(released, 5);
    expect(Math.abs(later.angle)).toBeLessThan(0.01);
    expect(Math.abs(later.velocity)).toBeLessThan(0.05);
  });

  it("passa do centro ao balançar (é um pêndulo, não só uma mola amortecida)", () => {
    const halfSwing = simulate({ angle: 0.5, velocity: 0 }, 0.6);
    expect(halfSwing.angle).toBeLessThan(0);
  });

  it("não passa do ângulo máximo e quica de volta com parte da velocidade", () => {
    const pushed = stepSwing({ angle: SWING.maxAngle - 0.01, velocity: 50 }, FRAME);
    expect(pushed.angle).toBe(SWING.maxAngle);
    expect(pushed.velocity).toBeLessThan(0);
    expect(Math.abs(pushed.velocity)).toBeLessThan(50);
  });

  it("respeita limites diferentes para cada lado", () => {
    const limits = { min: -0.05, max: 0.3 };
    expect(stepSwing({ angle: -0.04, velocity: -20 }, FRAME, limits).angle).toBe(-0.05);
    expect(stepSwing({ angle: 0.29, velocity: 20 }, FRAME, limits).angle).toBe(0.3);
  });

  it("limita passos longos (aba que volta do fundo) para não explodir", () => {
    const afterLongPause = stepSwing({ angle: 0.3, velocity: 0 }, 5);
    expect(Math.abs(afterLongPause.angle)).toBeLessThanOrEqual(0.3);
  });
});

describe("limitsFromRoom", () => {
  it("dá a cada lado o ângulo em que a base do cartão encosta na folga", () => {
    const limits = limitsFromRoom(50, 100, 500);
    expect(Math.sin(-limits.min) * 500).toBeCloseTo(50);
    expect(Math.sin(limits.max) * 500).toBeCloseTo(100);
  });

  it("não passa do teto com muito espaço e trava o lado sem espaço", () => {
    expect(limitsFromRoom(5000, -20, 500)).toEqual({ min: -SWING.maxAngle, max: 0 });
  });
});

describe("angleFromPivot", () => {
  it("é zero logo abaixo do pivô e positivo à direita", () => {
    expect(angleFromPivot(100, 0, 100, 200)).toBe(0);
    expect(angleFromPivot(100, 0, 300, 200)).toBeCloseTo(Math.PI / 4);
    expect(angleFromPivot(100, 0, -100, 200)).toBeCloseTo(-Math.PI / 4);
  });
});

describe("dragAngle", () => {
  it("soma ao ângulo inicial quanto o ponteiro girou em volta do pivô", () => {
    expect(dragAngle(0.1, 0.2, 0.3)).toBeCloseTo(0.2);
  });

  it("respeita o ângulo máximo", () => {
    expect(dragAngle(0, 0, 3)).toBe(SWING.maxAngle);
    expect(dragAngle(0, 0, -3)).toBe(-SWING.maxAngle);
  });
});

describe("approach", () => {
  it("chega perto do alvo sem passar dele", () => {
    const value = approach(0, 10, 1, 9);
    expect(value).toBeGreaterThan(9.9);
    expect(value).toBeLessThanOrEqual(10);
  });

  it("não muda nada em um passo de zero segundos", () => {
    expect(approach(3, 10, 0, 9)).toBe(3);
  });
});

describe("tiltFromPointer", () => {
  it("fica reto com o ponteiro no centro", () => {
    const tilt = tiltFromPointer(0.5, 0.5, 14);
    expect(tilt.x).toBeCloseTo(0);
    expect(tilt.y).toBeCloseTo(0);
  });

  it("inclina até o máximo nos cantos e ignora posições fora do cartão", () => {
    expect(tiltFromPointer(1, 0, 14)).toEqual({ x: 14, y: 14 });
    expect(tiltFromPointer(-2, 3, 14)).toEqual({ x: -14, y: -14 });
  });
});
