"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  CakeSlice,
  ChevronRight,
  ExternalLink,
  FolderTree,
  LayoutDashboard,
  LogOut,
  Menu,
  MapPinned,
  Package,
  ShoppingCart,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/store/ThemeToggle";

const NAV_ITEMS = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard, caption: "Store pulse" },
  { label: "Products", href: "/admin/products", icon: Package, caption: "Menu & inventory" },
  { label: "Orders", href: "/admin/orders", icon: ShoppingCart, caption: "Track fulfilment" },
  { label: "Categories", href: "/admin/categories", icon: FolderTree, caption: "Organize the menu" },
  { label: "Delivery Areas", href: "/admin/delivery-areas", icon: MapPinned, caption: "Coverage & charges" },
  // { label: "Customers", href: "/admin/users", icon: Users, caption: "People & access" },
] as const;

const PAGE_TITLES: Record<string, string> = {
  "/admin": "Store Overview",
  "/admin/products": "Product Catalog",
  "/admin/products/new": "New Product",
  "/admin/orders": "Order Management",
  "/admin/categories": "Menu Categories",
  "/admin/delivery-areas": "Delivery Settings",
  "/admin/users": "Customer Directory",
};

function isActive(pathname: string, href: string) {
  return href === "/admin" ? pathname === href : pathname.startsWith(href);
}

function getPageTitle(pathname: string) {
  if (pathname.includes("/products/") && pathname.endsWith("/edit")) return "Edit Product";
  return PAGE_TITLES[pathname] ?? "Bakery Operations";
}

function initials(name?: string) {
  return name?.split(" ").map((part) => part[0]).join("").toUpperCase().slice(0, 2) || "HB";
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { profile, signOut } = useAuth();

  return (
    <div className="flex h-full flex-col bg-[#111108] text-[#fff8f0]">
      <div className="px-5 pb-6 pt-5">
        <Link href="/admin" className="group flex items-center gap-3" onClick={onNavigate}>
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[hsl(48,96%,46%)] shadow-[0_12px_30px_-12px_rgba(180,140,0,.6)] transition-transform group-hover:rotate-6">
            <CakeSlice className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm font-black tracking-[0.18em]">HEAVEN BAKERS</span>
            <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.26em] text-[#b0a090]">
              Admin Studio
            </span>
          </span>
        </Link>
      </div>

      <div className="mx-5 rounded-2xl border border-white/[0.08] bg-white/[0.045] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/75">Store is online</span>
        </div>
        <p className="mt-1.5 text-xs text-[#9a9580]">Operations workspace</p>
      </div>

      <nav className="mt-6 flex-1 space-y-1.5 px-3">
        <p className="mb-3 px-3 text-[9px] font-bold uppercase tracking-[0.25em] text-[#8a8570]">Manage</p>
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group flex items-center gap-3 rounded-2xl px-3 py-3 transition-all duration-200",
                active ? "bg-[#fff4e9] text-[#1a1600] shadow-sm" : "text-[#a09888] hover:bg-white/[0.06] hover:text-white"
              )}
            >
              <span className={cn("flex h-9 w-9 items-center justify-center rounded-xl transition-colors", active ? "bg-[hsl(48,96%,46%)] text-white" : "bg-white/[0.05] group-hover:bg-white/[0.08]")}>
                <item.icon className="h-[17px] w-[17px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-bold">{item.label}</span>
                <span className={cn("mt-0.5 block text-[10px]", active ? "text-[#7a7560]" : "text-[#757060]")}>{item.caption}</span>
              </span>
              <ChevronRight className={cn("h-3.5 w-3.5 transition-transform", active ? "text-[hsl(48,96%,46%)]" : "opacity-0 group-hover:translate-x-0.5 group-hover:opacity-70")} />
            </Link>
          );
        })}
      </nav>

      <div className="m-3 rounded-[1.35rem] border border-white/[0.08] bg-white/[0.045] p-2">
        <Link href="/" target="_blank" onClick={onNavigate} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-[#a09888] transition-colors hover:bg-white/[0.06] hover:text-white">
          <ExternalLink className="h-4 w-4" />
          View live storefront
        </Link>
        <div className="my-1 h-px bg-white/[0.07]" />
        <div className="flex items-center gap-3 px-2 py-2">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[hsl(48,96%,46%)]/20 text-xs font-black text-[#d4a800] ring-1 ring-inset ring-[#b8930a]/20">
            {initials(profile?.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-white">{profile?.name}</p>
            <p className="mt-0.5 truncate text-[9px] font-bold uppercase tracking-wider text-[#8a8570]">{profile?.role.replace("_", " ")}</p>
          </div>
          <button onClick={() => signOut()} aria-label="Sign out" className="rounded-lg p-2 text-[#8a8570] transition-colors hover:bg-white/[0.06] hover:text-white">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function AdminSidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-[276px] shrink-0 overflow-hidden lg:block">
      <SidebarContent />
    </aside>
  );
}

export function AdminTopbar() {
  const pathname = usePathname();

  return (
    <header className="hidden h-[76px] shrink-0 items-center justify-between border-b border-border/70 bg-background/80 px-8 backdrop-blur-xl lg:flex">
      <div>
        <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-primary">Heaven Bakers / Admin</p>
        <h2 className="mt-1 text-sm font-bold">{getPageTitle(pathname)}</h2>
      </div>
      <div className="flex items-center gap-2">
        <Button asChild variant="outline" size="sm" className="h-9 rounded-full bg-background px-4 text-xs">
          <Link href="/" target="_blank"><ExternalLink className="mr-2 h-3.5 w-3.5" />Open store</Link>
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}

export function AdminMobileHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border/70 bg-background/90 px-4 backdrop-blur-xl lg:hidden">
      <Link href="/admin" className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground"><CakeSlice className="h-4 w-4" /></span>
        <span className="text-xs font-black tracking-[0.17em]">HEAVEN BAKERS</span>
      </Link>
      <div className="flex items-center gap-1">
        <ThemeToggle />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full" aria-label="Open admin menu"><Menu className="h-5 w-5" /></Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[88vw] max-w-[320px] border-0 p-0">
            <SidebarContent onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
