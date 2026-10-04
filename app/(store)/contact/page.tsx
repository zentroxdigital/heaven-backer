"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Copy,
  Check,
  Send,
  Clock,
  ExternalLink,
  Instagram,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  createWhatsAppUrl,
  GOOGLE_MAP_EMBED_URL,
  GOOGLE_MAP_URL,
  INSTAGRAM_URL,
  SHOP_ADDRESS,
  SHOP_EMAIL,
  SHOP_PHONE_NUMBERS,
} from "@/lib/constants";

const INQUIRY_TYPES = [
  { id: "general", label: "General Inquiry" },
  { id: "orders", label: "Order Status" },
  { id: "wholesale", label: "Wholesale / Bulk" },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [inquiryType, setInquiryType] = useState("general");
  const [submitting, setSubmitting] = useState(false);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleCopy(text: string, label: string) {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    toast.success(`${label} copied to clipboard!`);
    setTimeout(() => setCopiedItem(null), 2000);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    const inquiryLabel = INQUIRY_TYPES.find((type) => type.id === inquiryType)?.label ?? "General Inquiry";
    const message = [
      "Hi Red Cherry Bakery,",
      "",
      `Inquiry: ${inquiryLabel}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Message: ${form.message.trim()}`,
    ].join("\n");

    window.open(createWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp", {
      description: "Review your message, then tap send in WhatsApp.",
    });
    setForm({ name: "", phone: "", message: "" });
    setSubmitting(false);
  }

  return (
    <div className="relative overflow-hidden py-12 lg:py-20">
      {/* Subtle Background Glow Elements */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" /> Get in Touch
          </span>
          <h1 className="display-heading mt-4 text-5xl text-foreground sm:text-6xl">
            We&apos;d love to hear from you
          </h1>
          <p className="mt-4 text-base text-muted-foreground">
            Have a question about a cake, flavor, custom order or delivery? Let&apos;s plan something lovely together.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          
          {/* Left Column: Location, Contact Cards & Quick Actions */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Interactive Map Card */}
            <div className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card/50 shadow-sm transition-all hover:shadow-md">
              <div className="aspect-[16/9] w-full overflow-hidden relative">
                <iframe
                  src={GOOGLE_MAP_EMBED_URL}
                  className="h-full w-full border-0 grayscale opacity-90 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Red Cherry Bakery location in Feni"
                />
                <a
                  href={GOOGLE_MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur-md shadow-sm transition-transform hover:scale-105"
                >
                  Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Address Strip */}
              <div className="p-5 flex items-start gap-3 border-t border-border/50 bg-card">
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-foreground">Visit Our Store</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {SHOP_ADDRESS}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Contact Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Phone Info Card */}
              <div className="p-5 rounded-2xl border border-border/80 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">Direct Call</span>
                </div>
                <div className="space-y-2">
                  {SHOP_PHONE_NUMBERS.map((display) => ({
                    display,
                    raw: `+${display.replace(/\D/g, "")}`,
                  })).map((phone) => (
                    <div key={phone.raw} className="flex items-center justify-between text-sm group">
                      <a href={`tel:${phone.raw}`} className="font-medium text-foreground hover:text-primary transition-colors">
                        {phone.display}
                      </a>
                      <button
                        onClick={() => handleCopy(phone.raw, phone.display)}
                        className="p-1 text-muted-foreground hover:text-foreground opacity-70 group-hover:opacity-100 transition-opacity"
                        title="Copy phone number"
                      >
                        {copiedItem === phone.display ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Email & Support Card */}
              <div className="p-5 rounded-2xl border border-border/80 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">Email Us</span>
                </div>
                <div className="flex items-center justify-between text-sm group">
                  <a href={`mailto:${SHOP_EMAIL}`} className="font-medium text-foreground hover:text-primary transition-colors truncate">
                    {SHOP_EMAIL}
                  </a>
                  <button
                    onClick={() => handleCopy(SHOP_EMAIL, "Email")}
                    className="p-1 text-muted-foreground hover:text-foreground opacity-70 group-hover:opacity-100 transition-opacity"
                    title="Copy email address"
                  >
                    {copiedItem === "Email" ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">Response time: Within 24 hours</p>
              </div>

            </div>

            {/* Business Hours & Quick WhatsApp Bar */}
            <div className="p-4 rounded-2xl border border-border/80 bg-card/50 backdrop-blur-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground flex items-center gap-2">
                    Store Hours <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
                  </p>
                  <p className="text-xs text-muted-foreground">Sat - Thu: 10:00 AM - 9:00 PM</p>
                </div>
              </div>
              <div className="flex w-full gap-2 sm:w-auto">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border px-4 py-2 text-xs font-medium transition-colors hover:border-primary/40 hover:text-primary sm:flex-none"
                >
                  <Instagram className="h-3.5 w-3.5" /> Instagram
                </a>
                <a
                  href={createWhatsAppUrl("Hi Red Cherry Bakery, I have a question.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-emerald-700 sm:flex-none"
                >
                  <MessageSquare className="h-3.5 w-3.5" /> WhatsApp Chat
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Modern Contact Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-3xl border border-border/80 bg-card shadow-xl shadow-black/5 relative overflow-hidden"
            >
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-foreground">Send us a message</h2>
                <p className="text-xs text-muted-foreground mt-1">
                  Fill out the details below and continue the conversation on WhatsApp.
                </p>
              </div>

              {/* Interactive Category Selector */}
              <div className="mb-6">
                <Label className="text-xs text-muted-foreground mb-2 block">Inquiry Type</Label>
                <div className="grid grid-cols-3 gap-2">
                  {INQUIRY_TYPES.map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setInquiryType(type.id)}
                      className={`py-2 px-3 text-xs font-medium rounded-xl border transition-all text-center ${
                        inquiryType === type.id
                          ? "bg-primary text-primary-foreground border-primary shadow-sm"
                          : "bg-background border-border hover:bg-muted text-muted-foreground"
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-xs font-medium">Your Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="e.g. Rihan Ahmed"
                    className="mt-1.5 rounded-xl border-border/80 focus-visible:ring-primary h-11"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-xs font-medium">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    placeholder="0181X-XXXXXX"
                    className="mt-1.5 rounded-xl border-border/80 focus-visible:ring-primary h-11"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-xs font-medium">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="How can we help you today?"
                    className="mt-1.5 rounded-xl border-border/80 focus-visible:ring-primary min-h-[120px] resize-none"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-xl font-medium h-12 shadow-md hover:shadow-lg transition-all mt-2"
                  disabled={submitting}
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      Opening WhatsApp...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Send className="h-4 w-4" /> Message on WhatsApp
                    </span>
                  )}
                </Button>
              </div>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
