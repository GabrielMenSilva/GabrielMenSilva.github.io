import { act, fireEvent, render } from "@testing-library/react";

import { mockMatchMedia, REDUCED_MOTION_QUERY } from "@/test-utils/match-media";

import { BinaryTrail } from "./binary-trail";

const FINE_POINTER_QUERY = "(pointer: fine)";

/** Contexto 2D falso: o jsdom não desenha em canvas. */
function mockCanvasContext() {
  const context = {
    clearRect: jest.fn(),
    fillText: jest.fn(),
    setTransform: jest.fn(),
  };
  jest
    .spyOn(HTMLCanvasElement.prototype, "getContext")
    .mockReturnValue(context as unknown as CanvasRenderingContext2D);
  return context;
}

/** Guarda os quadros pedidos e roda um quando o teste mandar. */
function mockAnimationFrames() {
  const frames: FrameRequestCallback[] = [];
  jest.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
    frames.push(callback);
    return frames.length;
  });
  jest.spyOn(window, "cancelAnimationFrame").mockImplementation(() => undefined);
  return {
    frames,
    runNext: () => act(() => frames.shift()?.(performance.now())),
  };
}

function moveMouse(x: number, y: number, pointerType = "mouse") {
  fireEvent(
    window,
    Object.assign(new MouseEvent("pointermove", { clientX: x, clientY: y }), { pointerType }),
  );
}

describe("BinaryTrail", () => {
  afterEach(() => jest.restoreAllMocks());

  it("é um canvas decorativo que não pega cliques", () => {
    mockMatchMedia([FINE_POINTER_QUERY]);
    mockCanvasContext();
    const { container } = render(<BinaryTrail />);
    const canvas = container.querySelector("canvas");
    expect(canvas).toHaveAttribute("aria-hidden", "true");
    expect(canvas).toHaveClass("pointer-events-none", "fixed");
  });

  it("com mouse, desenha 0s e 1s onde o cursor passa", () => {
    mockMatchMedia([FINE_POINTER_QUERY]);
    const context = mockCanvasContext();
    const animation = mockAnimationFrames();
    render(<BinaryTrail />);

    moveMouse(100, 100);
    expect(animation.frames).toHaveLength(1);
    animation.runNext();

    expect(context.fillText).toHaveBeenCalledTimes(1);
    const [char, x] = context.fillText.mock.calls[0];
    expect(["0", "1"]).toContain(char);
    expect(x).toBeCloseTo(100, 0);
  });

  it("não desenha com o toque", () => {
    mockMatchMedia([FINE_POINTER_QUERY]);
    mockCanvasContext();
    const animation = mockAnimationFrames();
    render(<BinaryTrail />);

    moveMouse(100, 100, "touch");
    expect(animation.frames).toHaveLength(0);
  });

  it("some com movimento reduzido", () => {
    mockMatchMedia([FINE_POINTER_QUERY, REDUCED_MOTION_QUERY]);
    mockCanvasContext();
    const animation = mockAnimationFrames();
    const { container } = render(<BinaryTrail />);

    moveMouse(100, 100);
    expect(container.querySelector("canvas")).toBeNull();
    expect(animation.frames).toHaveLength(0);
  });
});
