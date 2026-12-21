"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function FloatingLeadWidgets() {
  const phoneDigits = siteConfig.contact.phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${phoneDigits}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 left-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-brand-success text-white shadow-card-hover transition-transform hover:scale-105"
    >
      <MessageCircle className="h-6 w-6 fill-current" />
    </a>
  );
}
