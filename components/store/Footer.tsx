"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUp,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { toast } from "sonner";
import {
  createWhatsAppUrl,
  GOOGLE_MAP_URL,
  INSTAGRAM_URL,
  SHOP_ADDRESS,
  SHOP_EMAIL,
  SHOP_PHONE_NUMBERS,
} from "@/lib/constants";

const MENU_LINKS = [
  ["Cakes", "/products?productType=cake"],
  ["Pastries", "/products?productType=pastry"],
  ["Desserts", "/products?productType=dessert"],
  ["Savory", "/products?productType=savory"],
] as const;

const PAGE_LINKS = [
  ["About Us", "/about"],
  ["All Products", "/products"],
  ["Contact", "/contact"],
  ["Track Order", "/track-order"],
] as const;

export function Footer() {
  const [email, setEmail] = useState("");
  const year = new Date().getFullYear();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Welcome to the Heaven Bakers family!", {
      description: "We'll keep you updated on fresh bakes and offers.",
    });
    setEmail("");
  }

  return (
    <footer className="bg-[#0a0a0a] text-white">
      {/* ── Top CTA band ── */}
      {/* <div className="bg-primary">
        <div className="site-container flex flex-col items-center justify-between gap-6 py-10 sm:py-12 lg:flex-row">
          <div>
            <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
              Never miss a fresh batch.
            </h3>
            <p className="mt-1 text-sm text-white/70">
              Subscribe for new flavors, seasonal treats & exclusive offers.
            </p>
          </div>
          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-md overflow-hidden rounded-full bg-black/20 ring-1 ring-white/20 sm:w-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="w-full min-w-0 bg-transparent px-6 py-3.5 text-sm text-white placeholder:text-white/40 focus:outline-none"
            />
            <button
              type="submit"
              className="flex shrink-0 items-center gap-1.5 bg-white px-6 text-sm font-bold text-primary transition-colors hover:bg-white/90"
            >
              Subscribe <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div> */}

      {/* ── Main footer grid ── */}
      <div className="site-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
        {/* Brand — spans 4 cols */}
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image
              src="/logo.jpg"
              alt="Heaven Bakers"
              width={48}
              height={48}
              className="rounded-xl"
            />
            <div>
              <p className="text-xl font-black tracking-wider">HEAVEN</p>
              <p className="text-[9px] font-bold uppercase tracking-[0.35em] text-primary">
                Bakers
              </p>
            </div>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-white/50">
            Handcrafted cakes, pastries & desserts made fresh every day in Feni.
            From birthdays to everyday cravings — we bake happiness.
          </p>
          <div className="mt-6 flex gap-2.5">
            <SocialIcon href="https://facebook.com" label="Facebook">
              <Facebook className="h-4 w-4" />
            </SocialIcon>
            <SocialIcon href={INSTAGRAM_URL} label="Instagram">
              <Instagram className="h-4 w-4" />
            </SocialIcon>
            <SocialIcon
              href={createWhatsAppUrl("Hi, I'd like to place an order!")}
              label="WhatsApp"
            >
              <MessageCircle className="h-4 w-4" />
            </SocialIcon>
          </div>
        </div>

        {/* Menu links — 2 cols */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-white/30">
            Menu
          </h4>
          <ul className="mt-5 space-y-3">
            {MENU_LINKS.map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-white/60 transition-colors hover:text-primary"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Page links — 2 cols */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-white/30">
            Pages
          </h4>
          <ul className="mt-5 space-y-3">
            {PAGE_LINKS.map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-white/60 transition-colors hover:text-primary"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact — 4 cols */}
        <div className="lg:col-span-4">
          <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-white/30">
            Get in Touch
          </h4>
          <ul className="mt-5 space-y-4">
            <li>
              <a
                href={GOOGLE_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 text-sm text-white/60 transition-colors hover:text-primary"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {SHOP_ADDRESS}
              </a>
            </li>
            <li>
              <div className="flex items-start gap-3 text-sm text-white/60">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="space-y-1">
                  {SHOP_PHONE_NUMBERS.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="block transition-colors hover:text-primary"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </li>
            <li>
              <a
                href={`mailto:${SHOP_EMAIL}`}
                className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                {SHOP_EMAIL}
              </a>
            </li>
          </ul>

          {/* Opening hours */}
          <div className="mt-6 rounded-xl bg-white/5 px-5 py-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
              Opening Hours
            </p>
            <div className="mt-2.5 space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-white/60">Saturday – Thursday</span>
                <span className="font-semibold text-white">
                  10:00 AM – 9:00 PM
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Friday</span>
                <span className="font-semibold text-red-400">Closed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/[0.06]">
        <div className="site-container flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/30 sm:flex-row">
          <p>
            &copy; {year}{" "}
            <span className="font-semibold text-white/50">Heaven Bakers</span>.
            All rights reserved. Developed by{" "}
            <a href="https://zentroxdigital.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-white/50 transition-colors hover:text-primary">Zentrox Digital</a>
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-white/40 transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowUp className="h-3 w-3" /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06] text-white/50 transition-all hover:bg-primary hover:text-white"
    >
      {children}
    </a>
  );
}
