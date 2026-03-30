import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-ui",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "AgRoots — Grow Together. Grow Smarter.",
  description:
    "The online agricultural community built for everyone who works the land. Connect with farmers, ranchers, and ag professionals across the country.",
  openGraph: {
    title: "AgRoots",
    description: "The community built for everyone who works the land.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen" style={{ fontFamily: "var(--font-ui, 'DM Sans', system-ui, sans-serif)" }}>
        {children}
      </body>
    </html>
  );
}
