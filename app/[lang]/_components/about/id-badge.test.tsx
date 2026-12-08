import { act, fireEvent, render, screen } from "@testing-library/react";

import { en } from "@/content/en";
import { pt } from "@/content/pt";
import { PROFILE } from "@/content/profile";
import { mockMatchMedia, REDUCED_MOTION_QUERY } from "@/test-utils/match-media";

import { IdBadge } from "./id-badge";

function renderBadge(about = pt.about) {
  return render(<IdBadge photoAlt={about.photoAlt} facts={about.facts} badge={about.badge} />);
}

describe("IdBadge", () => {
  it("mostra a foto, o nome e o cargo na frente do crachá", () => {
    renderBadge();
    expect(screen.getByRole("img", { name: pt.about.photoAlt })).toBeInTheDocument();
    expect(screen.getByText(PROFILE.name)).toBeVisible();
    expect(screen.getByText(pt.about.badge.role)).toBeVisible();
  });

  it("usa o texto do idioma da página", () => {
    renderBadge(en.about);
    expect(screen.getByText(en.about.badge.role)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: en.about.badge.flip })).toBeInTheDocument();
  });

  it("vira pelo botão, que é o caminho acessível por teclado", () => {
    renderBadge();
    const button = screen.getByRole("button", { name: pt.about.badge.flip });
    expect(button).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
  });

  it("vira com um toque no cartão", () => {
    renderBadge();
    fireEvent.click(screen.getByText(PROFILE.name));
    expect(screen.getByRole("button", { name: pt.about.badge.flip })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("esconde o verso dos leitores de tela, porque ele repete os fatos da seção", () => {
    renderBadge();
    const [firstFact] = pt.about.facts;
    expect(screen.queryByText(firstFact.value)).not.toBeNull();
    expect(screen.queryByRole("term")).toBeNull();
  });

  describe("arrastar", () => {
    /** O jsdom não tem PointerEvent: sem ele, pointerId e clientX chegam vazios ao componente. */
    beforeAll(() => {
      if (typeof window.PointerEvent !== "undefined") return;
      class TestPointerEvent extends MouseEvent {
        pointerId: number;
        pointerType: string;
        constructor(type: string, init: PointerEventInit = {}) {
          super(type, init);
          this.pointerId = init.pointerId ?? 0;
          this.pointerType = init.pointerType ?? "mouse";
        }
      }
      Object.defineProperty(window, "PointerEvent", {
        configurable: true,
        writable: true,
        value: TestPointerEvent,
      });
    });

    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    function swingOf(element: HTMLElement): number {
      return Number.parseFloat(element.style.getPropertyValue("--badge-swing"));
    }

    it("balança ao soltar, volta para perto do centro e não vira o crachá", () => {
      const { container } = renderBadge();
      const root = container.firstElementChild as HTMLElement;
      const card = screen.getByText(PROFILE.name).closest("[class*='cursor-grab']") as HTMLElement;
      const pointer = { pointerId: 1, button: 0, pointerType: "mouse" };

      fireEvent.pointerDown(card, { ...pointer, clientX: 0, clientY: 200 });
      fireEvent.pointerMove(card, { ...pointer, clientX: 120, clientY: 200 });
      act(() => jest.advanceTimersByTime(50));
      const heldAngle = swingOf(root);
      expect(heldAngle).toBeLessThan(-20);

      fireEvent.pointerUp(card, { ...pointer, clientX: 120, clientY: 200 });
      fireEvent.click(card);
      act(() => jest.advanceTimersByTime(300));
      expect(swingOf(root)).toBeGreaterThan(heldAngle);

      act(() => jest.advanceTimersByTime(6000));
      expect(Math.abs(swingOf(root))).toBeLessThan(4);
      expect(screen.getByRole("button", { name: pt.about.badge.flip })).toHaveAttribute(
        "aria-pressed",
        "false",
      );
    });
  });

  it("com movimento reduzido continua virando", () => {
    mockMatchMedia([REDUCED_MOTION_QUERY]);
    renderBadge();
    const button = screen.getByRole("button", { name: pt.about.badge.flip });
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
  });
});
