import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Brighton & Hove Loft Conversions | Expert Loft Specialists",
  description:
    "Professional loft conversion specialists in Brighton & Hove. Modern designs, quality craftsmanship, and trusted service. Get your free quote today.",
  keywords: [
    "loft conversion",
    "Brighton",
    "Hove",
    "home extension",
    "attic conversion",
    "Brighton builders",
  ],
  openGraph: {
    title: "Brighton & Hove Loft Conversions",
    description:
      "Expert loft conversion specialists serving Brighton & Hove. Modern designs, quality craftsmanship.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
