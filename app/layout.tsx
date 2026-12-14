import type { Metadata } from "next";
import { Dancing_Script } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import { Providers } from "@/providers";
import "./globals.css";

const signature = Dancing_Script({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-signature" });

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
      <body className={signature.variable}>
        <NextTopLoader color="#e5b800" height={3} showSpinner={false} shadow={false} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
