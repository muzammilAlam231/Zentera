"use client";

import { useEffect, useState } from "react";

export type Viewport = "mobile" | "tablet" | "laptop" | "desktop";

export function useViewport() {
  const [viewport, setViewport] = useState<Viewport>(() => {
    if (typeof window === "undefined") return "desktop";
    const width = window.innerWidth;
    if (width < 768) return "mobile";
    if (width < 1024) return "tablet";
    if (width < 1440) return "laptop";
    return "desktop";
  });

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      if (width < 768) setViewport("mobile");
      else if (width < 1024) setViewport("tablet");
      else if (width < 1440) setViewport("laptop");
      else setViewport("desktop");
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return viewport;
}
