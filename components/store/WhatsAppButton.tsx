"use client";

import { MessageCircle } from "lucide-react";
import { createWhatsAppUrl } from "@/lib/constants";

export function WhatsAppButton() {
  return (
    <a
      href={createWhatsAppUrl("Hi Red Cherry Bakery, I have a question.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Red Cherry Bakery on WhatsApp"
      className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-white shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl"
    >
      <MessageCircle className="h-5 w-5 text-white" strokeWidth={2} />
      <span className="text-sm font-semibold">Message</span>
    </a>
  );
}
