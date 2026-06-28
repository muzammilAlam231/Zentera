"use client";

import { useState } from "react";
import ShowcaseWaveGallery from "@/components/ShowcaseWaveGallery";
import ShowcaseLightbox from "@/components/ShowcaseLightbox";
import { showcaseItems, type ShowcaseItem } from "@/data/site";

export default function PortfolioSection() {
  const [activeItem, setActiveItem] = useState<ShowcaseItem | null>(null);

  return (
    <>
      <section id="portfolio" className="section-pad section-contained showcase-section">
        <div className="mx-auto w-full max-w-6xl">
          <div className="showcase-section-header mb-8 sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3b82f6]">
              Client showcase
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-4xl">Our work</h2>
            <p className="mt-3 max-w-xl text-sm text-white/65 sm:text-base">
              Tap a project to view the full image.
            </p>
          </div>

          <ShowcaseWaveGallery items={showcaseItems} onSelect={setActiveItem} />
        </div>
      </section>

      <ShowcaseLightbox item={activeItem} onClose={() => setActiveItem(null)} />
    </>
  );
}
