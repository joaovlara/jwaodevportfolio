import type { Metadata } from "next";
import { seoConfig } from "./seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Bakbak_One } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = seoConfig;

const bakbakOne = Bakbak_One({
  subsets: ["latin"],
  variable: "--font-bakbak-one",
  weight: "400",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className={`${bakbakOne.variable} overflow-x-hidden`}>
        <Header />
        {children}
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
