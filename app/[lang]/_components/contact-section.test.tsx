import { render, screen } from "@testing-library/react";

import { en } from "@/content/en";
import { PROFILE } from "@/content/profile";
import { pt } from "@/content/pt";

import { ContactSection } from "./contact-section";

function renderContact({ dictionary = pt, hasResume = false } = {}) {
  return render(
    <ContactSection
      contact={dictionary.contact}
      opensInNewTab={dictionary.ui.opensInNewTab}
      hasResume={hasResume}
    />,
  );
}

describe("ContactSection", () => {
  it("usa a frase como título da seção", () => {
    renderContact();
    expect(screen.getByRole("heading", { level: 2, name: "Vamos conversar?" })).toBeInTheDocument();
    renderContact({ dictionary: en });
    expect(screen.getByRole("heading", { level: 2, name: "Let's talk." })).toBeInTheDocument();
  });

  it("oferece e-mail, LinkedIn e GitHub", () => {
    renderContact();
    expect(screen.getByRole("link", { name: /Enviar e-mail/ })).toHaveAttribute(
      "href",
      `mailto:${PROFILE.email}`,
    );
    expect(screen.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute(
      "href",
      PROFILE.links.linkedin,
    );
    expect(screen.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
      "href",
      PROFILE.links.github,
    );
  });

  it("só mostra o currículo quando o PDF existe", () => {
    const { unmount } = renderContact({ hasResume: false });
    expect(screen.queryByRole("link", { name: /currículo/i })).not.toBeInTheDocument();
    unmount();
    renderContact({ hasResume: true });
    expect(screen.getByRole("link", { name: /currículo/i })).toHaveAttribute("download");
  });

  it("não tem formulário nem telefone", () => {
    const { container } = renderContact();
    expect(container.querySelector("form")).toBeNull();
    expect(container.querySelector('a[href^="tel:"]')).toBeNull();
  });
});
