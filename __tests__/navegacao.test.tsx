import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/app/page";

describe("Navegação e estrutura da página", () => {
  it("renderiza as landmarks principais", () => {
    render(<Home />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Navegação principal" }),
    ).toBeInTheDocument();
  });

  it("tem link da marca para o início", () => {
    render(<Home />);

    const brand = screen.getByRole("link", { name: "Início" });
    expect(brand).toHaveAttribute("href", "#inicio");
  });

  it("liga os itens do menu às seções da página", () => {
    render(<Home />);

    const nav = screen.getByRole("navigation", { name: "Navegação principal" });

    expect(within(nav).getByRole("link", { name: "Sobre" })).toHaveAttribute(
      "href",
      "#sobre",
    );
    expect(within(nav).getByRole("link", { name: "Experiência" })).toHaveAttribute(
      "href",
      "#experiencia",
    );
    expect(within(nav).getByRole("link", { name: "Habilidades" })).toHaveAttribute(
      "href",
      "#habilidades",
    );
  });

  it("oferece CTA de contato no cabeçalho por e-mail", () => {
    render(<Home />);

    const header = screen.getByRole("banner");
    const cta = within(header).getByRole("link", { name: /vamos conversar/i });

    expect(cta).toHaveAttribute("href", "mailto:lucas.wallace99@gmail.com");
  });

  it("expõe as âncoras das seções usadas pelo menu", () => {
    const { container } = render(<Home />);

    expect(container.querySelector("#inicio")).toBeInTheDocument();
    expect(container.querySelector("#sobre")).toBeInTheDocument();
    expect(container.querySelector("#experiencia")).toBeInTheDocument();
    expect(container.querySelector("#habilidades")).toBeInTheDocument();
  });

  it("abre o LinkedIn em nova aba com rel noreferrer", () => {
    render(<Home />);

    const heroLinkedIn = screen.getByRole("link", { name: /^linkedin$/i });

    expect(heroLinkedIn).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/lucaswallacesilva",
    );
    expect(heroLinkedIn).toHaveAttribute("target", "_blank");
    expect(heroLinkedIn).toHaveAttribute("rel", "noreferrer");
  });

  it("mantém os ícones decorativos escondidos de leitores de tela", () => {
    const { container } = render(<Home />);

    const icons = container.querySelectorAll("svg[aria-hidden='true']");
    expect(icons.length).toBeGreaterThan(0);
  });
});
