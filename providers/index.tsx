"use client";

import { ThemeProvider } from "./theme-provider";
import { QueryProvider } from "./query-provider";
import { AuthProvider } from "./auth-provider";
import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
      <QueryProvider>
        <AuthProvider>
          {children}
          <Toaster position="top-center" richColors closeButton theme="system" />
        </AuthProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
