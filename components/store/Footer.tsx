"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Clock, ExternalLink, Facebook, Instagram, MapPin, MessageCircle, Phone, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createWhatsAppUrl, GOOGLE_MAP_EMBED_URL, GOOGLE_MAP_URL, INSTAGRAM_URL, SHOP_ADDRESS, SHOP_EMAIL, SHOP_PHONE_NUMBERS } from "@/lib/constants";

export function Footer() {
  const [email, setEmail] = useState("");
  const year = new Date().getFullYear();

  function handleNewsletterSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!email.trim()) return;
    toast.success("Welcome to the Heaven Bakers family!", {
      description: "We will keep you updated on fresh bakes and special offers.",
    });
    setEmail("");
  }

  return (
    <footer className="relative overflow-hidden border-t border-[#222] bg-[#111111] text-[#e8e0d8]">
      <div className="border-b border-white/10 bg-black/10">
        <div className="luxury-container flex flex-col items-center justify-between gap-5 px-4 py-8 lg:flex-row md:px-8">
          <div className="space-y-1 text-center lg:text-left">
            <Badge className="mb-1 border border-primary/30 bg-primary/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-primary">
              <Sparkles className="mr-1 inline h-3 w-3" /> Heaven Bakers Updates
            </Badge>
            <h3 className="text-lg font-black text-white sm:text-xl">Fresh Bakes, Offers &amp; Celebration Ideas</h3>
            <p className="text-xs text-[#a09888]">Be the first to hear about new flavors and seasonal specials.</p>
          </div>
          <form onSubmit={handleNewsletterSubmit} className="flex w-full max-w-md items-center gap-2 sm:w-auto">
            <Input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email address" className="h-11 rounded-xl border-white/10 bg-black/20 text-xs text-white placeholder:text-[#807060]" />
            <Button type="submit" className="h-11 shrink-0 rounded-xl bg-primary px-6 text-xs font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/90">
              <Send className="mr-1.5 h-3.5 w-3.5" /> Join
            </Button>
          </form>
        </div>
      </div>

      <div className="luxury-container relative z-10 grid gap-9 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 md:px-8">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/logo.jpg" alt="Heaven Bakers" width={44} height={44} className="rounded-lg" />
            <div><p className="text-lg font-black tracking-[0.12em] text-white">HEAVEN</p><p className="text-[9px] font-bold uppercase tracking-[0.35em] text-primary">Bakers</p></div>
          </Link>
          <p className="text-xs leading-relaxed text-[#a09888]">Fresh cakes, pastries, desserts and savory treats handcrafted for everyday cravings and special celebrations.</p>
          <div className="flex gap-3">
            <SocialLink href="https://facebook.com" label="Facebook"><Facebook className="h-4 w-4" /></SocialLink>
            <SocialLink href={INSTAGRAM_URL} label="Instagram"><Instagram className="h-4 w-4" /></SocialLink>
            <SocialLink href={createWhatsAppUrl("Hi Heaven Bakers, I have a question.")} label="WhatsApp"><MessageCircle className="h-4 w-4" /></SocialLink>
          </div>
        </div>

        <FooterLinks title="Our Menu" links={[
          ["Cakes", "/products?productType=cake"], ["Pastries", "/products?productType=pastry"],
          ["Desserts", "/products?productType=dessert"], ["Savory Treats", "/products?productType=savory"],
          ["New Bakes", "/products?sort=newest"],
        ]} />
        <FooterLinks title="Quick Links" links={[["About Us", "/about"], ["All Products", "/products"], ["Contact", "/contact"], ["Staff Login", "/admin/login"]]} />

        <div>
          <h4 className="border-l-2 border-primary pl-2.5 text-xs font-black uppercase tracking-[0.2em] text-white">Visit &amp; Contact</h4>
          <ul className="mt-4 space-y-3.5 text-xs text-[#a09888]">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-primary" /><a href={GOOGLE_MAP_URL} target="_blank" rel="noopener noreferrer">{SHOP_ADDRESS}</a></li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-primary" /><div>{SHOP_PHONE_NUMBERS.map((phone) => <a key={phone} href={`tel:+${phone.replace(/\D/g, "")}`} className="block">{phone}</a>)}</div></li>
            <li className="flex gap-2"><MessageCircle className="h-4 w-4 shrink-0 text-primary" /><a href={`mailto:${SHOP_EMAIL}`}>{SHOP_EMAIL}</a></li>
            <li className="flex gap-2"><Clock className="h-4 w-4 shrink-0 text-primary" /><span>Sat - Thu: 10:00 AM - 9:00 PM</span></li>
          </ul>
          <div className="group relative mt-4 h-24 overflow-hidden rounded-xl border border-white/10 bg-black/20">
            <iframe
              src={GOOGLE_MAP_EMBED_URL}
              title="Heaven Bakers location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 grayscale opacity-75 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100"
            />
            <a
              href={GOOGLE_MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-lg bg-black/60 px-2.5 py-1.5 text-[10px] font-bold text-white shadow-lg backdrop-blur transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Open map <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="luxury-container flex items-center justify-between px-4 py-4 text-xs text-[#807060] md:px-8">
          <p>&copy; {year} <span className="font-bold text-[#d4c8b8]">Heaven Bakers</span>. All rights reserved.</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-1 hover:text-white"><ArrowUp className="h-3.5 w-3.5" /> Top</button>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: [string, string][] }) {
  return <div><h4 className="border-l-2 border-primary pl-2.5 text-xs font-black uppercase tracking-[0.2em] text-white">{title}</h4><ul className="mt-4 space-y-2.5 text-xs text-[#a09888]">{links.map(([label, href]) => <li key={href}><Link href={href} className="transition-colors hover:text-primary">{label}</Link></li>)}</ul></div>;
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#a09888] transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">{children}</a>;
}
