"use client";

import { useProject } from "@/context/ProjectContext";
import { services } from "@/data/site";

export default function ProjectSection() {
  const { activeProject, setActiveProject } = useProject();

  return (
    <section
      id="services"
      className="section-pad overflow-hidden px-5 md:pl-20 md:pr-10"
      data-active={activeProject ?? ""}
    >
      <div className="mx-auto mb-10 max-w-7xl md:mb-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3b82f6]">What we do</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-5xl">
          Services built for brands that want to grow online
        </h2>
        <p className="mt-4 max-w-xl text-sm text-white/60 md:text-base">
          Tap or hover a service to preview our work. Each area is handled by a dedicated creative
          team.
        </p>
      </div>

      <div
        className="titles mx-auto max-w-7xl"
        onMouseLeave={() => setActiveProject(null)}
      >
        {services.map(service => {
          const isActive = activeProject === service.id;

          return (
            <button
              key={service.id}
              type="button"
              {...{ "img-title": service.id }}
              className={`title group w-full text-left ${isActive ? "is-active" : ""}`}
              onMouseEnter={() => setActiveProject(service.id)}
              onFocus={() => setActiveProject(service.id)}
              onClick={() => setActiveProject(isActive ? null : service.id)}
              aria-pressed={isActive}
            >
              <div className="title-meta">
                <small>{service.year}</small>
                <span className="title-hint">{isActive ? "Selected" : "Preview"}</span>
              </div>
              <div className="title-content">
                <h3>{service.title}</h3>
                <p className="title-description">{service.description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
