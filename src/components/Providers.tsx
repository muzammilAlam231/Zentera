"use client";

import { ProjectProvider } from "@/context/ProjectContext";
import SmoothScroll from "@/components/SmoothScroll";
import FirebaseAnalytics from "@/components/FirebaseAnalytics";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      <ProjectProvider>
        <FirebaseAnalytics />
        {children}
      </ProjectProvider>
    </SmoothScroll>
  );
}
