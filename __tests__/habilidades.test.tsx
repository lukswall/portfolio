import { render, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/app/page";

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Sass / SCSS",
  "Tailwind CSS",
  "Styled Components",
  "Jest",
  "Git",
  "Docker",
];

const tools = [
  "Azure DevOps",
  "Jira",
  "Linear",
  "Postman",
  "Figma",
  "SonarQube",
  "Slack",
  "Microsoft Teams",
];

function getSkillsSection(): HTMLElement {
  const section = document.getElementById("habilidades");
  if (!section) throw new Error("Seção #habilidades não encontrada");
  return section;
}

describe("Seção Habilidades", () => {
  it("lista todas as tecnologias de desenvolvimento", () => {
    render(<Home />);
    const section = getSkillsSection();

    for (const skill of skills) {
      expect(within(section).getByText(skill, { exact: true })).toBeInTheDocument();
    }
  });

  it("lista todas as ferramentas de colaboração", () => {
    render(<Home />);
    const section = getSkillsSection();

    for (const tool of tools) {
      expect(within(section).getByText(tool, { exact: true })).toBeInTheDocument();
    }
  });

  it("agrupa em Desenvolvimento e Ferramentas & colaboração", () => {
    render(<Home />);
    const section = getSkillsSection();

    expect(within(section).getByRole("heading", { level: 3, name: "Desenvolvimento" })).toBeInTheDocument();
    expect(
      within(section).getByRole("heading", { level: 3, name: "Ferramentas & colaboração" }),
    ).toBeInTheDocument();
  });

  it("não repete itens dentro da seção", () => {
    render(<Home />);
    const section = getSkillsSection();

    const chips = Array.from(section.querySelectorAll(".chips span")).map(
      (node) => node.textContent,
    );

    expect(chips).toHaveLength(skills.length + tools.length);
    expect(new Set(chips).size).toBe(chips.length);
  });
});
