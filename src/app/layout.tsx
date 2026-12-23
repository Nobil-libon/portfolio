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

export const metadata: Metadata = {
  title: "Nobil S. — AI & Data Science Student | Aspiring AI/ML Engineer",
  description:
    "Portfolio of Nobil S., a final-year B.Tech Artificial Intelligence and Data Science student (CGPA: 8.05). Building practical solutions with Machine Learning, NLP, and Generative AI.",
  keywords: [
    "Nobil S.",
    "AI & Data Science Student",
    "Aspiring AI/ML Engineer",
    "Machine Learning",
    "NLP",
    "Generative AI",
    "PyTorch",
    "RAG",
    "pgvector",
    "Python",
    "FastAPI",
    "Portfolio",
  ],
  authors: [{ name: "Nobil S.", url: "https://github.com/Nobil-libon" }],
  creator: "Nobil S.",
  openGraph: {
    title: "Nobil S. — AI & Data Science Student | Aspiring AI/ML Engineer",
    description:
      "Building practical solutions with Machine Learning and AI. Final-year B.Tech AI & Data Science student.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nobil S. — AI & Data Science Student | Aspiring AI/ML Engineer",
    description:
      "Building practical solutions with Machine Learning and AI. Final-year B.Tech AI & Data Science student.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased selection:bg-[#d7eadd] selection:text-[#114d36]">
        {children}
      </body>
    </html>
  );
}
