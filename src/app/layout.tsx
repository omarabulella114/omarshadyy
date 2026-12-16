import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const siteUrl = "https://omarshadyy-xi.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Omar Shady | Director & Photographer",
    template: "%s | Omar Shady",
  },
  description: "A filmmaker, photographer, and creative director crafting cinematic visual stories — films, photography, and creative projects worldwide.",
  keywords: ["Omar Shady", "filmmaker", "photographer", "director", "cinematography", "creative director", "films", "portfolio"],
  authors: [{ name: "Omar Shady" }],

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Omar Shady",
    title: "Omar Shady | Director & Photographer",
    description: "A filmmaker, photographer, and creative director crafting cinematic visual stories — films, photography, and creative projects worldwide.",
    images: [
      {
        url: "/hero.jpeg",
        width: 1200,
        height: 630,
        alt: "Omar Shady - Director & Photographer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Omar Shady | Director & Photographer",
    description: "A filmmaker, photographer, and creative director crafting cinematic visual stories.",
    images: ["/hero.jpeg"],
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/hero.jpeg",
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
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}
