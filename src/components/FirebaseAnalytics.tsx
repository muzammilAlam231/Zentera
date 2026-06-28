"use client";

import { useEffect } from "react";
import { initAnalytics } from "@/lib/firebase";

export default function FirebaseAnalytics() {
  useEffect(() => {
    initAnalytics().catch(() => {
      // Analytics is non-critical; never let it affect the page.
    });
  }, []);

  return null;
}
