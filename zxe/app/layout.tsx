import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, VT323 } from "next/font/google";
import "./globals.css";
import { InfoTooltipProvider } from "@/components/InfoTooltip";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const vt323 = VT323({
  variable: "--font-vt323",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZX Editor",
  description: "ZX Spectrum graphics editor suite",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${vt323.variable} antialiased`}
      >
        <InfoTooltipProvider>
          {children}
        </InfoTooltipProvider>
        {/* Cloudflare Web Analytics */}
        <Script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "31d70ea878fb4c659fb6ffb3b6c60279"}'
        />
      </body>
    </html>
  );
}
