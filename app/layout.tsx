import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anagha VS | Digital Marketing Portfolio",
  description: "Digital marketing portfolio of Anagha VS featuring campaign results, SEO projects, and creative work."
};

const themeInitScript = `
(() => {
  try {
    const key = "portfolio-theme";
    const stored = localStorage.getItem(key);
    const system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = stored || system;
  } catch (_e) {
    document.documentElement.dataset.theme = "light";
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
