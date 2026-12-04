import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hanee-portfolio.netlify.app"),
  title: {
    default: "Hanifa | Software Engineering Student & Full-Stack Developer",
    template: "%s | Hanifa (PulseDev)",
  },
  description:
    "Full-Stack Software Engineering student specializing in Next.js, React, Node.js, Laravel/PHP, and relational databases. Explore projects, skills, and get in touch.",
  keywords: [
    "Hanifa Ibrahim Buba",
    "PulseDev",
    "Software Engineering",
    "Full-Stack Developer",
    "Next.js",
    "Node.js",
    "Laravel",
    "Portfolio",
  ],
  authors: [{ name: "Hanifa Ibrahim Buba", url: "https://github.com/hanifabuba848" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hanee-portfolio.netlify.app",
    siteName: "PulseDev | Hanifa Portfolio",
    title: "Hanifa | Full-Stack Software Engineering Portfolio",
    description:
      "Building scalable web applications, sleek user interfaces, and robust backend systems with Next.js, Node.js, Laravel, and MySQL/PostgreSQL.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PulseDev - Hanifa Ibrahim Buba Full-Stack Software Engineering Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hanifa | Full-Stack Software Engineering Portfolio",
    description:
      "Full-Stack Software Engineering student building scalable web apps with Next.js, Node.js, Laravel, and SQL databases.",
    images: ["/og-image.png"],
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
    <html lang="en">
      <body className={`${inter.className} bg-black text-white`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
