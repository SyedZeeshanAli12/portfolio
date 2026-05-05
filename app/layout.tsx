import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Syed Zeeshan Ali — AI Engineer",
  description: "Agentic AI Architect · MCP Server Developer · AI-First QA Engineer",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
