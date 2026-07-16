import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lucas Wallace — Desenvolvedor Front-end",
  description: "Portfólio de Lucas Wallace, Desenvolvedor Front-end especializado em React, Next.js e TypeScript.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
