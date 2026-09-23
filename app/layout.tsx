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
  title: "Kievia — Something Thoughtful Is Taking Shape",
  description:
    "Official upcoming page for Kievia (kievia.com). We are crafting a new standard in digital design and experience.",
  keywords: ["Kievia", "kievia.com", "upcoming", "design", "technology"],
  openGraph: {
    title: "Kievia — Coming Soon",
    description: "Official upcoming page for Kievia. Stay tuned.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#fbfbfd] text-zinc-900 selection:bg-zinc-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
