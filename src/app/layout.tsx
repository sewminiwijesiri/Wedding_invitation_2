import type { Metadata } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Great_Vibes,
  Noto_Serif_Sinhala,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
  display: "swap",
});

const notoSerifSinhala = Noto_Serif_Sinhala({
  subsets: ["sinhala", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sinhala",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ayesha & Manuja | Wedding Invitation — January 20, 2027",
  description:
    "Mr. & Mrs. Perera together with Mr. & Mrs. Perera request the honour of your presence to celebrate the marriage of their children, Ayesha & Manuja, at Hotel Suisse, Kandy.",
  openGraph: {
    title: "Ayesha & Manuja — Wedding Invitation",
    description:
      "Wednesday, January 20, 2027 · Poruwa Ceremony at 9:15 AM · Hotel Suisse, Kandy",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${cinzel.variable} ${greatVibes.variable} ${notoSerifSinhala.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory-bg text-ink-primary font-serif">
        {children}
      </body>
    </html>
  );
}
