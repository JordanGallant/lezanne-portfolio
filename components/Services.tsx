import { ChainLink, Heart, Ladybug, Star } from "./Motifs";

const services = [
  {
    n: "01",
    title: "Editorial Styling",
    desc: "Concepting, casting wardrobe, sourcing, and on-set direction for print and digital editorials.",
    deliver: ["Mood treatment", "Sourcing & returns", "On-set 1–3 days", "Credit list"]
  },
  {
    n: "02",
    title: "Music Video & Tour",
    desc: "Multi-look wardrobes for artists. Hero looks, dancer fits, custom commissions, fittings.",
    deliver: ["Artist + dancer fits", "Custom commissions", "Tailoring liaison", "Travel-ready kit"]
  },
  {
    n: "03",
    title: "Brand Campaign",
    desc: "Creative-direction-adjacent styling for lookbooks, campaigns, and product launches.",
    deliver: ["Concept dev", "Talent fittings", "Set styling", "Look continuity"]
  },
  {
    n: "04",
    title: "Personal / Press",
    desc: "Press tours, premiere looks, awards, and selective long-term personal styling clients.",
    deliver: ["Look strategy", "Designer requests", "Tailoring", "On-the-day dress"]
  }
];

export default function Services() {
  return (
    <section id="services" className="relative px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between">
          <div>
            <span className="pill">[03] Services</span>
            <h2 className="mt-4 font-display text-6xl italic md:text-8xl">
              What I <span className="chrome-text">do</span>
            </h2>
          </div>
          <Ladybug className="hidden h-16 w-16 -rotate-12 md:block" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[28px] border border-ink/20 bg-ink/20 md:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.n}
              className="group relative bg-cream p-8 transition-colors hover:bg-bone"
              data-cursor="hover"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-60">
                  {s.n} —
                </span>
                <Star className="h-4 w-4 text-ink opacity-0 transition group-hover:opacity-100" />
              </div>
              <h3 className="mt-4 font-display text-4xl italic md:text-5xl">{s.title}</h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed opacity-80">{s.desc}</p>

              <ul className="mt-6 grid grid-cols-2 gap-2">
                {s.deliver.map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] opacity-80"
                  >
                    <Heart className="h-3 w-3 text-bubblegum" />
                    {d}
                  </li>
                ))}
              </ul>

              <ChainLink className="absolute -right-6 -bottom-6 h-20 w-40 -rotate-12 opacity-30 transition group-hover:opacity-60" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
