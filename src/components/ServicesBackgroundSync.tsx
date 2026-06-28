"use client";

import { useEffect } from "react";
import { useProject } from "@/context/ProjectContext";

export default function ServicesBackgroundSync() {
  const { setActiveProject } = useProject();

  useEffect(() => {
    const main = document.querySelector("main");
    const section = document.getElementById("services");
    if (!main || !section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          main.classList.add("services-in-view");
        } else {
          main.classList.remove("services-in-view");
          setActiveProject(null);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      main.classList.remove("services-in-view");
    };
  }, [setActiveProject]);

  return null;
}
