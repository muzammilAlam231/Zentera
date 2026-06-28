import { stats } from "@/data/site";

export default function StatsBar() {
  return (
    <section id="stats-bar" className="section-pad section-contained">
      <div className="glass-panel glass-panel-contained mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {stats.map(item => (
            <div key={item.label} className="glass-card text-center md:text-left">
              <p className="text-3xl font-bold text-[#3b82f6] md:text-4xl">{item.value}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-widest text-white/60">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
