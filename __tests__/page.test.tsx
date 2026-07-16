import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/app/page";

describe("Página inicial", () => {
  it("apresenta Lucas como desenvolvedor Front-end", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /eu construo experiências digitais que fazem sentido/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(/react, next\.js e typescript/i),
    ).toBeInTheDocument();
  });

  it("exibe as principais seções do portfólio", () => {
    render(<Home />);

    expect(screen.getByText("SOBRE MIM")).toBeInTheDocument();
    expect(screen.getByText("EXPERIÊNCIA")).toBeInTheDocument();
    expect(screen.getByText("HABILIDADES")).toBeInTheDocument();
  });

  it("oferece links válidos para contato e LinkedIn", () => {
    render(<Home />);

    expect(screen.getByRole("link", { name: /entre em contato/i })).toHaveAttribute(
      "href",
      "mailto:lucas.wallace99@gmail.com",
    );

    const linkedinLinks = screen.getAllByRole("link", { name: /linkedin/i });
    expect(linkedinLinks[0]).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/lucaswallacesilva",
    );
  });
});
