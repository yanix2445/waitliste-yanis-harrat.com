import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caprasimo } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const text = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-text",
  display: "swap",
});

const display = Caprasimo({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-caprasimo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La v2 se prépare · Yanis HARRAT",
  description:
    "La v2 du portfolio de Yanis HARRAT, technicien systèmes et réseaux, se prépare. Laissez votre adresse : un seul e-mail, le jour de l'ouverture.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: "La v2 se prépare · Yanis HARRAT",
    description: "Mettez votre nom sur la liste : un seul e-mail, le jour de l'ouverture.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf5ec" },
    { media: "(prefers-color-scheme: dark)", color: "#12100e" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${text.variable} ${display.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
