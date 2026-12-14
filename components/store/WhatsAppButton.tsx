"use client";

import { MessageCircle } from "lucide-react";
import { createWhatsAppUrl } from "@/lib/constants";

export function WhatsAppButton() {
  return (
    <a
      href={createWhatsAppUrl("Hi Heaven Bakers, I have a question.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Heaven Bakers on WhatsApp"
      className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl"
    >
      <MessageCircle className="h-5 w-5" strokeWidth={2} />
    </a>
  );
}
