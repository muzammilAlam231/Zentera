"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { ShowcaseItem } from "@/data/site";

type ShowcaseLightboxProps = {
  item: ShowcaseItem | null;
  onClose: () => void;
};

export default function ShowcaseLightbox({ item, onClose }: ShowcaseLightboxProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!item) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [item, onClose]);

  if (!item || !mounted) return null;

  return createPortal(
    <div
      className="showcase-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div className="showcase-lightbox-backdrop" onClick={onClose} aria-hidden="true" />

      <div className="showcase-lightbox-content">
        <header className="showcase-lightbox-header">
          <button type="button" onClick={onClose} className="showcase-back-btn">
            <i className="ri-arrow-left-line text-lg" />
            <span>Back</span>
          </button>
          <h2 className="showcase-lightbox-title">{item.title}</h2>
        </header>

        <div className="showcase-lightbox-image-wrap">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-contain"
            sizes="100vw"
            priority
          />
        </div>

        <button type="button" onClick={onClose} className="showcase-back-btn-floating">
          <i className="ri-arrow-left-line" />
          Back to work
        </button>
      </div>
    </div>,
    document.body
  );
}
