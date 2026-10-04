"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { CakeSlice } from "lucide-react";
import { AdminMobileHeader, AdminSidebar, AdminTopbar } from "@/components/admin/AdminSidebar";
import { useAuth } from "@/providers/auth-provider";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { profile, loading, isAdmin } = useAuth();
  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage || loading) return;
    if (!profile || !isAdmin) router.replace("/admin/login");
  }, [isLoginPage, loading, profile, isAdmin, router]);

  if (isLoginPage) return <>{children}</>;

  if (loading || !isAdmin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f7f5ee] dark:bg-[#0a0a00]">
        <span className="flex h-12 w-12 animate-pulse items-center justify-center rounded-2xl bg-primary text-primary-foreground"><CakeSlice className="h-5 w-5" /></span>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Opening bakery studio...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#f7f5ee] dark:bg-[#0a0a00]">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminMobileHeader />
        <AdminTopbar />
        <main className="flex-1 overflow-x-hidden p-4 sm:p-6 xl:p-8 2xl:p-10">
          <div className="mx-auto w-full max-w-[1500px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
