import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "PIXORA | Discover More. Shop Smarter.",
    template: "%s | PIXORA",
  },
  description:
    "Discover electronics, fashion, home essentials, beauty, and more at PIXORA. Explore products and enjoy a smarter shopping experience.",
  applicationName: "PIXORA",
  keywords: [
    "PIXORA",
    "online marketplace",
    "online shopping",
    "electronics",
    "fashion",
    "home essentials",
    "beauty",
  ],
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
