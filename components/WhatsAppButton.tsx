"use client";

import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { useWhatsAppMessage, DEFAULT_MESSAGE } from "@/contexts/WhatsAppMessageContext";

const WHATSAPP_NUMBER = "905337816505";

export default function WhatsAppButton() {
  const t = useTranslations("home");
  const ctx = useWhatsAppMessage();
  const message = ctx?.message ?? DEFAULT_MESSAGE;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  const label = t("ctaWhatsApp");

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group fixed bottom-5 end-5 z-[90] flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_10px_30px_-10px_rgba(28,26,24,0.55)] transition-[padding] duration-500 ease-out-expo hover:pe-5 md:bottom-7 md:end-7"
    >
      <MessageCircle className="h-6 w-6 shrink-0" aria-hidden />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[14px] font-medium opacity-0 transition-[max-width,opacity] duration-500 ease-out-expo group-hover:max-w-[12rem] group-hover:opacity-100">
        {label}
      </span>
    </a>
  );
}
