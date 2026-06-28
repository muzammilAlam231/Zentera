import { contact, highlights } from "@/data/site";

export default function AboutSection() {
  return (
    <section id="about" className="section-pad section-contained">
      <div className="glass-panel glass-panel-contained mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3b82f6]">
              About Zentera
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">
              A creative agency focused on social-first growth
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/80 md:text-lg">
              We combine branding, content production, and digital marketing to help businesses show
              up consistently and professionally online. Whether you need a full rebrand or monthly
              social content, we tailor every project to your goals and audience.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/55">{contact.address}</p>
            <a href="#portfolio" className="btn-glass mt-8 inline-flex items-center gap-2">
              See client work
              <i className="ri-arrow-right-line" />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map(item => (
              <article key={item.title} className="glass-card">
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#3b82f6]/20 text-[#93c5fd] ring-1 ring-[#3b82f6]/30">
                  <i className="ri-sparkling-2-line" />
                </span>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
