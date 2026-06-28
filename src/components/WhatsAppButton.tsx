"use client";

import { contact } from "@/data/site";

export default function WhatsAppButton() {
  return (
    <a
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-0 overflow-hidden rounded-full bg-[#25D366] text-white shadow-lg transition-all hover:gap-2 hover:pr-5"
    >
      <span className="flex h-14 w-14 items-center justify-center">
        <i className="ri-whatsapp-line text-2xl" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all group-hover:max-w-[8rem] group-hover:opacity-100">
        Chat now
      </span>
    </a>
  );
}
