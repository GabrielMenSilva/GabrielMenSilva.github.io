import { fireEvent, render, screen, within } from "@testing-library/react";

import { en } from "@/content/en";
import { pt } from "@/content/pt";

import { SkillsSection } from "./skills-section";

function renderSkills(dictionary = pt) {
  return render(
    <SkillsSection technologies={dictionary.technologies} knowledge={dictionary.knowledge} />,
  );
}

/** Cards de tópico: <section> com título (papel "region"), ligados a um h3 grupo-*. */
function topicCards() {
  return screen
    .getAllByRole("region")
    .filter((card) => card.getAttribute("aria-labelledby")?.startsWith("grupo-"));
}

/** Nome acessível de um card (vem do aria-labelledby). */
function accessibleName(button: HTMLElement) {
  const id = button.getAttribute("aria-labelledby");
  return id ? document.getElementById(id)?.textContent : null;
}

function tileNames(card: HTMLElement) {
  return within(card)
    .getAllByRole("listitem")
    .map((item) => item.textContent);
}

describe("SkillsSection", () => {
  it("abre com o título da seção como h2", () => {
    renderSkills();
    expect(screen.getByRole("heading", { level: 2, name: "Habilidades" })).toBeInTheDocument();
  });

  it("tem 6 cards, um por tópico, cada um com o título em h3", () => {
    renderSkills();
    const cards = topicCards();
    expect(cards).toHaveLength(6);
    expect(
      cards.map((card) => within(card).getByRole("heading", { level: 3 }).textContent),
    ).toEqual(["Linguagens", "Banco de dados", "Front-end", "Back-end", "Mobile", "Ferramentas"]);
  });

  it("cada card tem as tecnologias certas, em quadrados", () => {
    renderSkills();
    const byName = (name: string) => tileNames(screen.getByRole("region", { name }));
    expect(byName("Linguagens")).toEqual(["JavaScript", "Java", "Python", "PHP"]);
    expect(byName("Banco de dados")).toEqual(["SQL", "PostgreSQL"]);
    expect(byName("Front-end")).toEqual(["HTML", "CSS", "React", "React Router", "Next.js"]);
    expect(byName("Back-end")).toEqual(["Node.js", "NestJS"]);
    expect(byName("Mobile")).toEqual(["React Native"]);
    expect(byName("Ferramentas")).toEqual(["Git", "GitHub"]);
  });

  it("cada quadrado tem o nome visível e o logo decorativo; nada é clicável", () => {
    renderSkills();
    const tiles = topicCards().flatMap((card) => within(card).getAllByRole("listitem"));
    expect(tiles).toHaveLength(16);
    for (const tile of tiles) {
      expect(tile.textContent?.trim().length).toBeGreaterThan(0);
      expect(tile.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
      expect(tile.querySelector("a, button, [tabindex]")).toBeNull();
    }
    expect(screen.queryByText(/Onde usei|PREENCHER/)).not.toBeInTheDocument();
  });

  it("o hover pinta a borda com a cor da tecnologia e o movimento fica atrás de motion-safe", () => {
    renderSkills();
    const javascript = screen.getByText("JavaScript").closest("li");
    expect(javascript).toHaveClass("hover:border-tech-javascript");
    expect(javascript).toHaveClass("motion-safe:hover:-translate-y-0.5");
    expect(javascript?.querySelector("svg")).toHaveClass(
      "motion-safe:group-hover:animate-tech-pop",
    );
    const movement = (javascript?.className ?? "")
      .split(/\s+/)
      .filter(
        (name) => !name.startsWith("transition-") && /translate|shadow-tile|animate/.test(name),
      );
    for (const name of movement) expect(name).toMatch(/^motion-safe:/);
  });

  it("Conhecimentos tem as listas Hard skills e Soft skills, um card-botão por competência", () => {
    renderSkills();
    expect(screen.getByRole("heading", { level: 3, name: "Conhecimentos" })).toBeInTheDocument();
    // Sem legenda abaixo do título: o card se explica ao passar o mouse ou tocar.
    expect(screen.queryByText(/Passe o mouse|toque em um card/)).not.toBeInTheDocument();
    const hard = screen.getByRole("group", { name: "Hard skills" });
    const soft = screen.getByRole("group", { name: "Soft skills" });
    expect(within(hard).getAllByRole("listitem")).toHaveLength(9);
    const softCards = within(soft).getAllByRole("button");
    expect(softCards.map(accessibleName)).toEqual(
      pt.knowledge.softSkills.items.map((item) => item.name),
    );
    for (const card of softCards) expect(card).toHaveAttribute("aria-expanded", "false");
  });

  describe("card de competência", () => {
    const [git] = pt.knowledge.hardSkills.items.filter((item) => item.id === "git");

    beforeAll(() => {
      // O jsdom não tem PointerEvent; sem ele o pointerType dos eventos se perde.
      class TestPointerEvent extends MouseEvent {
        pointerType: string;
        constructor(type: string, init: PointerEventInit = {}) {
          super(type, init);
          this.pointerType = init.pointerType ?? "";
        }
      }
      Object.defineProperty(window, "PointerEvent", {
        configurable: true,
        writable: true,
        value: TestPointerEvent,
      });
    });

    /** A peça que gira é o primeiro filho do botão. */
    function isFlipped(card: HTMLElement) {
      return card.firstElementChild?.classList.contains("rotate-y-180") ?? false;
    }

    function expectClosed(card: HTMLElement) {
      expect(card).toHaveAttribute("aria-expanded", "false");
      expect(card).not.toHaveAccessibleDescription();
      expect(isFlipped(card)).toBe(false);
    }

    function expectOpen(card: HTMLElement) {
      expect(card).toHaveAttribute("aria-expanded", "true");
      expect(card).toHaveAccessibleDescription(git.description);
      expect(isFlipped(card)).toBe(true);
    }

    it("com mouse, vira ao passar por cima e desvira ao sair, sem precisar clicar", () => {
      renderSkills();
      const card = screen.getByRole("button", { name: git.name });
      expectClosed(card);

      fireEvent.pointerEnter(card, { pointerType: "mouse" });
      expectOpen(card);

      // Clicar com o mouse não desvira enquanto ele está em cima.
      fireEvent.pointerDown(card, { pointerType: "mouse" });
      fireEvent.click(card);
      expectOpen(card);

      fireEvent.pointerLeave(card, { pointerType: "mouse" });
      expectClosed(card);

      // Apertou o mouse e soltou fora do card: o Enter seguinte do teclado ainda vira.
      fireEvent.pointerEnter(card, { pointerType: "mouse" });
      fireEvent.pointerDown(card, { pointerType: "mouse" });
      fireEvent.pointerLeave(card, { pointerType: "mouse" });
      fireEvent.click(card);
      expectOpen(card);
    });

    it("no toque e no teclado, vira ao clicar e desvira ao clicar de novo", () => {
      renderSkills();
      const card = screen.getByRole("button", { name: git.name });

      // O toque também dispara pointerenter/leave, mas não deve virar sozinho.
      fireEvent.pointerEnter(card, { pointerType: "touch" });
      expectClosed(card);

      fireEvent.pointerDown(card, { pointerType: "touch" });
      fireEvent.click(card);
      expectOpen(card);
      fireEvent.pointerLeave(card, { pointerType: "touch" });
      expectOpen(card);

      // Enter/Espaço chegam como clique sem pointerdown.
      fireEvent.click(card);
      expectClosed(card);
    });
  });

  it("usa os nomes do inglês na página em inglês", () => {
    renderSkills(en);
    expect(screen.getByRole("region", { name: "Databases" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Tools" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Knowledge" })).toBeInTheDocument();
  });
});
