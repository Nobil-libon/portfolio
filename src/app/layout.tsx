import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "100 800",
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAFAF7",
  width: "device-width",
  initialScale: 1,
};

const title = "Nobil S. | AI/ML Engineering & Python Development";
const description =
  "Explore Nobil S.’s Python, SQL and AI projects, from a RAG assistant for gym staff to streaming anomaly detection and full-stack e-commerce.";

export const metadata: Metadata = {
  metadataBase: new URL("https://nobil.dumbwell.in"),
  title,
  description,
  alternates: { canonical: "/" },
  authors: [{ name: "Nobil S.", url: "https://github.com/Nobil-libon" }],
  creator: "Nobil S.",
  openGraph: {
    title, description, url: "/", type: "website", locale: "en_IN",
    siteName: "Nobil S.", images: [{ url: "/portfolio.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/portfolio.png"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} data-scroll-behavior="smooth">
      <body className="antialiased selection:bg-[#d7eadd] selection:text-[#114d36]">
        {children}
      </body>
    </html>
  );
}
