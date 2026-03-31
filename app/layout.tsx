import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { RootShell } from "@/components/root-shell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: "Marketplace Finance Control Center",
  description:
    "Dashboard profit, simulasi fee, dan buku kas untuk seller Shopee + TikTok Shop."
};

export default function RootLayout({
  children
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id">
      <body className={inter.variable}>
        <RootShell>{children}</RootShell>
      </body>
    </html>
  );
}
