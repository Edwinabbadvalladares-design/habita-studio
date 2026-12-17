"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/config";
import { useContactConfig } from "@/lib/useContactConfig";

export function FloatingWhatsApp() {
  const config = useContactConfig();
  const href = buildWhatsAppUrl(
    config.whatsappNumber,
    "Hola Habita Studio, me gustaría solicitar información y una cotización para mi proyecto."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp a Habita Studio"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-medium text-white shadow-lg shadow-emerald-950/20 hover:bg-[#15803D] hover:scale-[1.02] transition"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
