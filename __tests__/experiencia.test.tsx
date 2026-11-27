import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/app/page";

function getExperienceSection(): HTMLElement {
  const section = document.getElementById("experiencia");
  if (!section) throw new Error("Seção #experiencia não encontrada");
  return section;
}

describe("Seção Experiência", () => {
  it("mostra a experiência na TicketSports", () => {
    render(<Home />);
    const section = getExperienceSection();

    expect(within(section).getByText("TicketSports")).toBeInTheDocument();
    expect(within(section).getByText("Desenvolvedor Front-end")).toBeInTheDocument();
    expect(within(section).getByText("NOV 2022 — JUN 2026")).toBeInTheDocument();
  });

  it("lista as responsabilidades do cargo", () => {
    render(<Home />);
    const section = getExperienceSection();

    expect(within(section).getByText("Interfaces responsivas integradas a APIs REST")).toBeInTheDocument();
    expect(within(section).getByText("Componentes reutilizáveis e Design System")).toBeInTheDocument();
    expect(within(section).getByText("Code review, testes com Jest e deploys")).toBeInTheDocument();
    expect(within(section).getByText("Colaboração em times Scrum e Kanban")).toBeInTheDocument();
  });
});

describe("Seção Sobre mim", () => {
  it("exibe os números de destaque", () => {
    render(<Home />);
    const section = document.getElementById("sobre");
    if (!section) throw new Error("Seção #sobre não encontrada");

    const stats = section.querySelector(".stats");
    expect(stats).not.toBeNull();

    expect(within(stats as HTMLElement).getByText("4")).toBeInTheDocument();
    expect(within(stats as HTMLElement).getByText("12+")).toBeInTheDocument();
    expect(within(stats as HTMLElement).getByText("100%")).toBeInTheDocument();
  });
});

describe("Contato", () => {
  it("disponibiliza e-mail e LinkedIn na seção final", () => {
    render(<Home />);

    const email = screen.getByRole("link", { name: /lucas\.wallace99@gmail\.com/i });
    expect(email).toHaveAttribute("href", "mailto:lucas.wallace99@gmail.com");
  });
});
