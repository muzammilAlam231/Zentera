import { contact } from "@/data/site";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="section-hero relative flex min-h-screen items-center px-5 pt-28 pb-24 sm:px-8 md:px-12 lg:px-16 xl:px-24"
    >
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="hero-content relative z-10 w-full">
        <p className="hero-eyebrow mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#3b82f6]">
          Social Media Marketing Agency · Rawalpindi
        </p>

        <h1 className="hero-title font-bold leading-[1.04]">
          <span className="gradient-text">Shaping</span>
          <br />
          The Next
          <br />
          Era of Creativity
        </h1>

        <p className="hero-lead mt-6 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
          Zentera helps brands grow with bold creative — from identity and content to campaigns
          that actually convert.
        </p>

        <p className="hero-sub mt-3 max-w-md text-sm leading-relaxed text-white/55">
          Based in Rawalpindi, working with businesses that want to stand out on social and beyond.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="btn-primary">
            Start a project
            <i className="ri-arrow-right-line" />
          </a>
          <a href="#portfolio" className="btn-secondary">
            View our work
            <i className="ri-gallery-line" />
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-white/70">
          <a
            href={contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Instagram
          </a>
          <span className="text-white/25">/</span>
          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            WhatsApp
          </a>
          <span className="text-white/25">/</span>
          <a href={`mailto:${contact.email}`} className="transition-colors hover:text-white">
            Email
          </a>
        </div>
      </div>

      <a
        href="#services"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-widest text-white/45 transition-colors hover:text-white/80"
        aria-label="Scroll to services"
      >
        <span>Scroll to explore</span>
        <i className="ri-arrow-down-line animate-bounce text-lg" />
      </a>
    </section>
  );
}
