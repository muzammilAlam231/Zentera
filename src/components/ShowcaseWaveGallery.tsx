"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/libs/gsap";
import ShowcaseWavePanel from "@/components/ShowcaseWavePanel";
import type { ShowcaseItem } from "@/data/site";

type ShowcaseWaveGalleryProps = {
  items: ShowcaseItem[];
  onSelect: (item: ShowcaseItem) => void;
};

export default function ShowcaseWaveGallery({ items, onSelect }: ShowcaseWaveGalleryProps) {
  const galleryRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!galleryRef.current) return;

      gsap.fromTo(
        galleryRef.current.querySelectorAll(".showcase-wave-card"),
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: {
            trigger: galleryRef.current,
            start: "top 85%",
          },
        }
      );
    },
    { scope: galleryRef }
  );

  return (
    <div ref={galleryRef} className="showcase-wave-grid">
      {items.map((item, index) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(item)}
          className="showcase-wave-card"
          aria-label={`View ${item.title}`}
        >
          <ShowcaseWavePanel image={item.image} phase={index * 0.85} />
          <div className="showcase-wave-caption">
            <p>{item.title}</p>
            <span>
              Open <i className="ri-fullscreen-line" />
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}
