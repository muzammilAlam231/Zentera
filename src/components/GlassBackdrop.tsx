"use client";

import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { useRef } from "react";
import { gsap } from "@/libs/gsap";

const backdropSlides = [
  "/tomorrowland.jpeg",
  "/navy-pier.jpeg",
  "/msi-chicago.jpeg",
  "/portfolio-1.jpeg",
  "/portfolio-2.jpeg",
];

export default function GlassBackdrop() {
  const layerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!layerRef.current) return;

    gsap.fromTo(
      layerRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: "#services",
          start: "bottom 85%",
          end: "bottom 35%",
          scrub: 0.6,
        },
      }
    );
  }, []);

  return (
    <div
      ref={layerRef}
      id="glass-backdrop"
      className="pointer-events-none fixed inset-0 z-[2] opacity-0"
      aria-hidden="true"
    >
      <div className="glass-backdrop-image" />
      <div className="glass-backdrop-slides">
        {backdropSlides.map((src, index) => (
          <div key={src} className={`glass-slide-wrap glass-slide-wrap-${index + 1}`}>
            <Image src={src} alt="" fill className="object-cover" sizes="100vw" />
          </div>
        ))}
      </div>
      <div className="glass-backdrop-mesh" />
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />
      <div className="ambient-grid absolute inset-0" />
      <div className="glass-backdrop-shine" />
    </div>
  );
}
