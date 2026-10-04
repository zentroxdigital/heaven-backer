"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CakeSlice, LayoutDashboard, LogOut, Menu, PackageSearch, ReceiptText, ShoppingBag, User, UserPlus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCartStore } from "@/lib/store/cart-store";
import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/auth-provider";
import { CategoryMegaMenu } from "./CategoryMegaMenu";
import { ThemeToggle } from "./ThemeToggle";

// Toggle to true to re-enable customer account features (Sign In, Register, My Orders)
const SHOW_USER_ACCOUNTS = false;

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Menu", href: "/products" },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Track Order", href: "/track-order" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/products") return pathname === "/products" || pathname.startsWith("/product/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

function initials(name?: string) {
  return name?.split(" ").map((part) => part[0]).join("").toUpperCase().slice(0, 2) || "RC";
}

export function Navbar() {
  const pathname = usePathname();
  const totalItems = useCartStore((state) => state.totalItems());
  const openDrawer = useCartStore((state) => state.openDrawer);
  const { profile, isAdmin, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[#2b1715] px-4 py-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#fff2e9] sm:text-[11px]">
        <span className="hidden sm:inline">Freshly baked every day</span>
        <span className="mx-3 hidden text-[#e97282] sm:inline">•</span>
        Custom cakes for your sweetest moments
        <span className="mx-3 hidden text-[#e97282] sm:inline">•</span>
        <span className="hidden sm:inline">Delivery available in Feni</span>
      </div>

      <div className="border-b border-border/70 bg-background/85 backdrop-blur-2xl">
        <div className="luxury-container flex h-[72px] items-center justify-between gap-4">
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild><Button variant="ghost" size="icon" className="rounded-full"><Menu className="h-5 w-5" /><span className="sr-only">Open menu</span></Button></SheetTrigger>
              <SheetContent side="left" className="flex w-[88vw] max-w-sm flex-col border-r-border bg-background p-0">
                <SheetHeader className="border-b border-border p-6 text-left"><SheetTitle><Brand /></SheetTitle></SheetHeader>
                <nav className="flex-1 space-y-2 p-5">
                  {NAV_LINKS.map((link) => <SheetClose asChild key={link.href}><Link href={link.href} className={cn("flex items-center justify-between rounded-2xl px-4 py-4 text-sm font-bold", isActive(pathname, link.href) ? "bg-primary text-primary-foreground" : "bg-secondary/60 text-foreground")}><span>{link.label}</span><ArrowRight className="h-4 w-4" /></Link></SheetClose>)}
                  <div className="grid grid-cols-2 gap-2 pt-4">
                    {["cake", "pastry", "dessert", "savory"].map((type) => <SheetClose asChild key={type}><Link href={`/products?productType=${type}`} className="rounded-xl border border-border bg-card px-3 py-3 text-center text-xs font-bold capitalize">{type}</Link></SheetClose>)}
                  </div>
                </nav>
                <div className="border-t border-border p-5 text-xs text-muted-foreground">Made fresh. Shared with love.</div>
              </SheetContent>
            </Sheet>
          </div>

          <Brand />

          <nav className="hidden items-center gap-1 lg:flex">
            <Link href="/" className={navClass(isActive(pathname, "/"))}>Home</Link>
            <Link href="/products" className={navClass(isActive(pathname, "/products"))}>Our Menu</Link>
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="h-10 rounded-full bg-transparent px-4 text-xs font-bold uppercase tracking-[0.14em] hover:bg-accent hover:text-primary data-[state=open]:bg-accent">Categories</NavigationMenuTrigger>
                  <NavigationMenuContent><CategoryMegaMenu /></NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <Link href="/about" className={navClass(isActive(pathname, "/about"))}>Our Story</Link>
            <Link href="/contact" className={navClass(isActive(pathname, "/contact"))}>Contact</Link>
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1">
            <span className="hidden sm:block"><ThemeToggle /></span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="rounded-full" aria-label="Account">{profile ? <Avatar className="h-8 w-8 border border-primary/25"><AvatarImage src={profile.avatarUrl} alt={profile.name} /><AvatarFallback className="bg-accent text-[10px] font-black text-primary">{initials(profile.name)}</AvatarFallback></Avatar> : <User className="h-[18px] w-[18px]" />}</Button></DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="mt-2 w-60 rounded-2xl p-2">
                <DropdownMenuItem asChild className="rounded-xl"><Link href="/track-order"><PackageSearch className="mr-2 h-4 w-4" />Track Order</Link></DropdownMenuItem>
                <DropdownMenuSeparator />
                {profile ? (
                  <>
                    {SHOW_USER_ACCOUNTS && <DropdownMenuLabel><p className="text-sm font-bold">{profile.name}</p><p className="mt-1 truncate text-xs font-normal text-muted-foreground">{profile.email}</p></DropdownMenuLabel>}
                    {SHOW_USER_ACCOUNTS && <DropdownMenuSeparator />}
                    {isAdmin && (
                      <DropdownMenuItem asChild className="rounded-xl"><Link href="/admin"><LayoutDashboard className="mr-2 h-4 w-4" />Admin Dashboard</Link></DropdownMenuItem>
                    )}
                    {SHOW_USER_ACCOUNTS && !isAdmin && (
                      <DropdownMenuItem asChild className="rounded-xl"><Link href="/account/orders"><ReceiptText className="mr-2 h-4 w-4" />My Orders</Link></DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={() => signOut()} className="rounded-xl text-primary"><LogOut className="mr-2 h-4 w-4" />Sign Out</DropdownMenuItem>
                  </>
                ) : (
                  <>
                    {SHOW_USER_ACCOUNTS && (
                      <>
                        <DropdownMenuItem asChild className="rounded-xl"><Link href="/login"><User className="mr-2 h-4 w-4" />Sign In</Link></DropdownMenuItem>
                        <DropdownMenuItem asChild className="rounded-xl"><Link href="/register"><UserPlus className="mr-2 h-4 w-4" />Create Account</Link></DropdownMenuItem>
                        <DropdownMenuSeparator />
                      </>
                    )}
                    <DropdownMenuItem asChild className="rounded-xl text-xs text-muted-foreground"><Link href="/admin/login" className="flex items-center justify-between">Staff sign in <ArrowRight className="h-3.5 w-3.5" /></Link></DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="ghost" size="icon" className="relative rounded-full" onClick={openDrawer} aria-label="Open bag"><ShoppingBag className="h-[18px] w-[18px]" />{totalItems > 0 && <Badge className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[9px] text-white">{totalItems > 99 ? "99+" : totalItems}</Badge>}</Button>
          </div>
        </div>
      </div>
    </header>
  );
}

function Brand() {
  return <Link href="/" className="group flex items-center gap-2.5"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_10px_25px_-10px_rgba(190,24,57,.75)] transition-transform group-hover:rotate-6"><CakeSlice className="h-5 w-5" /></span><span className="flex flex-col"><span className="text-sm font-black tracking-[0.22em] sm:text-base">RED CHERRY</span><span className="mt-0.5 text-[8px] font-extrabold uppercase tracking-[0.36em] text-primary">Artisan Bakery</span></span></Link>;
}

function navClass(active: boolean) {
  return cn("rounded-full px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] transition-colors hover:bg-accent hover:text-primary", active && "bg-accent text-primary");
}
