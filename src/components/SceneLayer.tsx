"use client";

import { useGSAP } from "@gsap/react";
import { useRef, type ReactNode } from "react";
import { gsap } from "@/libs/gsap";

export default function SceneLayer({ children }: { children: ReactNode }) {
  const layerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!layerRef.current) return;

    gsap.to(layerRef.current, {
      opacity: 0.45,
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#services",
        start: "bottom 85%",
        end: "bottom 35%",
        scrub: 0.6,
      },
    });
  }, []);

  return (
    <div ref={layerRef} id="scene-layer" className="pointer-events-none fixed inset-0 z-[1]">
      {children}
    </div>
  );
}
