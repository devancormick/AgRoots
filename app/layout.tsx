import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  themeColor: "#3A6B35",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://agrooots.com"),
  title: {
    template: "%s | AgRoots",
    default: "AgRoots — Grow Together. Grow Smarter.",
  },
  description:
    "The online agricultural community built for everyone who works the land. Connect with farmers, ranchers, and ag professionals to share knowledge, trade equipment, and grow together.",
  keywords: [
    "agriculture",
    "farming",
    "ranching",
    "agricultural community",
    "farm marketplace",
    "farmers network",
    "crop discussion",
    "livestock",
    "rural community",
    "agtech",
  ],
  authors: [{ name: "AgRoots", url: "https://agrooots.com" }],
  creator: "AgRoots",
  publisher: "AgRoots",
  applicationName: "AgRoots",
  category: "agriculture",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://agrooots.com",
    siteName: "AgRoots",
    title: "AgRoots — Grow Together. Grow Smarter.",
    description:
      "The online agricultural community built for everyone who works the land.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AgRoots — Grow Together. Grow Smarter.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AgRoots — Grow Together. Grow Smarter.",
    description:
      "The online agricultural community built for everyone who works the land.",
    images: ["/og-image.png"],
    creator: "@agrooots",
    site: "@agrooots",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
