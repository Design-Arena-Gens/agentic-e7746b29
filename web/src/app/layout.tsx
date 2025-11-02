import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Agents Main | Queen & Hive Orchestration",
  description:
    "Agents Main is a modular multi-agent Claude orchestration system with a plugin marketplace, hive coordination, and enterprise safeguards.",
  metadataBase: new URL("https://agentic-e7746b29.vercel.app"),
  openGraph: {
    title: "Agents Main | Queen & Hive Orchestration",
    description:
      "Claude-centric multi-agent operating system with plugin marketplace, hive coordination, and atomic workflows.",
    url: "https://agentic-e7746b29.vercel.app",
    siteName: "Agents Main",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agents Main | Queen & Hive Orchestration",
    description:
      "Explore the Claude plugin marketplace and Queen & Hive orchestration system for multi-agent execution.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jetbrains.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
