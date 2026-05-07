import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Figma Design System Auditor",
  description: "Audit Figma files for design system consistency. Find components that don't match your design system standards."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b30f3e12-8453-4589-b873-de5b559403c9"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
