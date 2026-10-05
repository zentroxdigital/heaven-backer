import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import { Providers } from "@/providers";
import "./globals.css";

const kanit = Kanit({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"], variable: "--font-kanit" });

export const metadata: Metadata = {
  title: {
    default: "Heaven Bakers — Freshly Baked Happiness",
    template: "%s | Heaven Bakers",
  },
  description:
    "Heaven Bakers offers freshly baked cakes, pastries, desserts and savory treats for every celebration.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={kanit.variable}>
        <NextTopLoader color="#e5b800" height={3} showSpinner={false} shadow={false} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
