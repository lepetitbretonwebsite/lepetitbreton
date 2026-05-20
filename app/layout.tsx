import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Inter, Caveat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Le Petit Breton — Crêperie traditionnelle bretonne à Paris 15",
  description:
    "Crêperie bretonne authentique au cœur du 15ème arrondissement de Paris. Galettes de blé noir, crêpes sucrées au caramel beurre salé, cidre fermier. 5 Bd Victor, 75015 Paris.",
  keywords: [
    "crêperie Paris 15",
    "galette bretonne",
    "crêpe Paris",
    "restaurant breton Paris",
    "cidre fermier",
    "Le Petit Breton",
    "5 Boulevard Victor",
    "crêperie traditionnelle",
  ],
  authors: [{ name: "Le Petit Breton" }],
  openGraph: {
    title: "Le Petit Breton — Crêperie bretonne à Paris 15",
    description:
      "Galettes de blé noir, crêpes au caramel beurre salé et cidre fermier. Une véritable crêperie bretonne à Paris.",
    locale: "fr_FR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable} ${caveat.variable}`}
    >
      <body className="font-sans bg-cream text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
