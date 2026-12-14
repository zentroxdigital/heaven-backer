"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ArrowRight, Menu, Phone, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const PAGE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Branches", href: "/branches" },
  { label: "Blog", href: "/blog" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
];

const STORE_LINK = { label: "Store", href: "/products" };
const CONTACT_LINK = { label: "Contact", href: "/contact" };

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/products") return pathname === "/products" || pathname.startsWith("/product/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur-xl">
      <div className="site-container relative flex h-16 items-center justify-between gap-4 xl:h-[72px]">
        <div className="flex items-center gap-3">
          <div className="xl:hidden">
            <Sheet>
              <SheetTrigger asChild><Button variant="ghost" size="icon" className="rounded-lg"><Menu className="h-5 w-5" /><span className="sr-only">Open menu</span></Button></SheetTrigger>
              <SheetContent side="left" className="flex w-[85vw] max-w-sm flex-col border-r-border bg-background p-0">
                <SheetHeader className="border-b border-border p-5 text-left"><SheetTitle><Brand /></SheetTitle></SheetHeader>
                <nav className="flex-1 space-y-1 p-4">
                  {[PAGE_LINKS[0], STORE_LINK, ...PAGE_LINKS.slice(1), CONTACT_LINK].map((link) => (
                    <SheetClose asChild key={link.href}>
                      <Link href={link.href} className={cn("flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold", isActive(pathname, link.href) ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary")}>
                        <span>{link.label}</span><ArrowRight className="h-4 w-4" />
                      </Link>
                    </SheetClose>
                  ))}
                  <div className="grid grid-cols-2 gap-2 pt-4">
                    {["cake", "pastry", "dessert", "savory"].map((type) => <SheetClose asChild key={type}><Link href={`/products?productType=${type}`} className="rounded-lg border border-border bg-card px-3 py-2.5 text-center text-xs font-semibold capitalize">{type}</Link></SheetClose>)}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          <Brand />
        </div>

        <Link
          href={STORE_LINK.href}
          className="absolute left-[16%] top-1/2 hidden h-9 -translate-y-1/2 items-center gap-1.5 rounded-full bg-primary/10 px-7 text-sm font-bold text-accent-foreground transition-colors hover:bg-primary/20 xl:inline-flex"
        >
          <Store className="h-4 w-4" />
          {STORE_LINK.label}
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 xl:flex">
          {PAGE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-bold transition-colors",
                isActive(pathname, link.href) ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href={CONTACT_LINK.href}
          style={{ "--aura-color": "hsl(var(--primary))" } as CSSProperties}
          className="aura flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-transparent px-5 text-sm font-bold text-primary shadow-md transition-colors hover:bg-primary hover:text-primary-foreground active:scale-[0.98]"
        >
          <Phone className="h-4 w-4" />
          Contact Us
        </Link>
      </div>
    </header>
  );
}

function Brand() {
  return <Link href="/" className="group flex shrink-0 items-center"><Image src="/logo.jpg" alt="Heaven Bakers" width={40} height={40} className="rounded-md" /></Link>;
}
