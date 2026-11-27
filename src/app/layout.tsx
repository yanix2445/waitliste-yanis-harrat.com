import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caprasimo } from "next/font/google";
import { SITE_IDENTITY } from "@/brand/site-identity";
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

const DEFAULT_TITLE = "Yanis HARRAT · Liste d'invités du portfolio v2";
const DEFAULT_DESCRIPTION =
  "La v2 du portfolio de Yanis HARRAT (technicien systèmes et réseaux à Paris) se prépare. Laissez votre e-mail : un seul message le jour de l'ouverture.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_IDENTITY.waitlistUrl),
  title: {
    default: DEFAULT_TITLE,
    template: "%s · Yanis HARRAT",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: "Liste d'invités · Yanis HARRAT",
  authors: [{ name: SITE_IDENTITY.name, url: SITE_IDENTITY.v1 }],
  creator: SITE_IDENTITY.name,
  publisher: SITE_IDENTITY.name,
  category: "technology",
  referrer: "origin-when-cross-origin",
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": "/llms.txt",
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: "Yanis HARRAT · Portfolio v2",
    title: DEFAULT_TITLE,
    description:
      "Je prépare la deuxième version de mon portfolio de technicien systèmes et réseaux à Paris. Mettez votre nom sur la liste : un seul e-mail le jour de l'ouverture.",
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description:
      "La v2 du portfolio de Yanis HARRAT se prépare. Un seul e-mail le jour de l'ouverture.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf5ec" },
    { media: "(prefers-color-scheme: dark)", color: "#130d0a" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${text.variable} ${display.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
