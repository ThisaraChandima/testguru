import { Counter } from "./Counter";
import { Reveal } from "./Reveal";
import { stats } from "@/lib/data";

export function StatBand() {
  return (
    <section
      className="relative overflow-hidden py-20 text-white"
      style={{ background: "linear-gradient(135deg, var(--brown2), var(--brown))" }}
    >
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gold)" }}
      />
      <div className="container-x relative grid grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((stat, i) => {
          const decimals = stat.label === "Average Rating" ? 1 : 0;
          return (
            <Reveal key={stat.label} delay={((i % 4) + 1) as 1 | 2 | 3 | 4} className="text-center">
              <div className="display text-5xl text-gold-lt md:text-6xl">
                <Counter value={stat.value} suffix={stat.suffix} decimals={decimals} />
              </div>
              <p className="mt-2 text-sm font-medium text-white/80">{stat.label}</p>
              <p className="font-sinhala text-xs text-white/50">{stat.labelSi}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
