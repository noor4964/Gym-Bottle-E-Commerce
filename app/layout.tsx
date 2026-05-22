import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SiteChrome } from "@/components/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ApexHydrate | Premium Gym Water Bottles",
  description: "Luxury performance water bottles engineered for athletes, built with premium materials and cinematic design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased bg-[#0b0b0b]`}
    >
      <body className="min-h-full bg-[#0b0b0b] text-white">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
