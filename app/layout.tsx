import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kievia — Something Extraordinary Is In Motion",
  description:
    "Official launch portal for Kievia. A next-generation platform engineered for intelligence, speed, and sensory beauty. Join the VIP priority waitlist.",
  keywords: ["Kievia", "Kievia.com", "upcoming platform", "VIP access", "technology"],
  openGraph: {
    title: "Kievia — Something Extraordinary Is In Motion",
    description: "Official launch portal for Kievia. Reserve your early access VIP pass.",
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
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#030712] text-slate-100 selection:bg-purple-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
