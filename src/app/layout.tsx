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

const DEFAULT_TITLE = "Liste d'invités du portfolio v2 · Yanis HARRAT";
const DEFAULT_DESCRIPTION =
  "Portfolio v2 de Yanis HARRAT, technicien systèmes et réseaux à Paris (alternance BTS SIO SISR sept. 2027). Un seul e-mail à l'ouverture, v1 en ligne.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_IDENTITY.waitlistUrl),
  title: {
    default: DEFAULT_TITLE,
    template: "%s · Yanis HARRAT",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "Yanis Harrat",
    "Yanis HARRAT",
    "technicien systèmes et réseaux Paris",
    "alternance BTS SIO SISR Paris",
    "portfolio systèmes et réseaux",
    "Windows Server 2025 Active Directory",
    "homelab Proxmox OPNsense Docker",
    "AppKite macOS Swift",
  ],
  applicationName: "Liste d'invités · Yanis HARRAT",
  authors: [{ name: SITE_IDENTITY.name, url: SITE_IDENTITY.v1 }],
  creator: SITE_IDENTITY.name,
  publisher: SITE_IDENTITY.name,
  category: "technology",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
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
    description: DEFAULT_DESCRIPTION,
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
