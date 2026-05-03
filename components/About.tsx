import { ChainBorder, Cloud, Flower, Heart, Ladybug, Star } from "./Motifs";

const moodboard = [
  "Destiny's Child tour archive",
  "Wet pavement ladybugs",
  "Chrome motorola flip",
  "Cumulus. Cottoncore. Cumulus.",
  "Gold curb chains worn three at once",
  "Y2K Avril red tie",
  "TLC No Scrubs jacket",
  "Bratz fashion week '03",
  "Mall kiosk silver butterfly clip"
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-bone px-5 py-24 md:px-10">
      <div className="absolute inset-0 grain pointer-events-none" />
      <ChainBorder className="absolute left-0 right-0 top-0" />
      <ChainBorder className="absolute bottom-0 left-0 right-0" />

      <Cloud className="absolute right-6 top-20 h-16 w-28 animate-float opacity-70" />
      <Flower className="absolute left-6 bottom-20 h-12 w-12 text-bubblegum animate-spin30" />
      <Ladybug className="absolute right-[20%] bottom-[18%] h-10 w-10 -rotate-6 animate-wobble" />

      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="pill">[02] About</span>
          <h2 className="mt-4 font-display text-6xl italic leading-[0.9] md:text-8xl">
            A wardrobe is a&nbsp;<span className="holo-text">character</span>.
          </h2>
          <p className="mt-8 max-w-md text-base leading-relaxed opacity-80">
            Lezanne styles wardrobes as worldbuilding — not outfits. She started
            in 2019 cutting up vintage on her bedroom floor in Stellenbosch, then
            assisted between Cape Town and Paris before going independent in 2023.
          </p>
          <p className="mt-4 max-w-md text-base leading-relaxed opacity-80">
            Today she splits time between editorial covers, tour wardrobes, and
            the occasional shoe drop. Always Y2K-inflected, always with a
            ladybug pin tucked somewhere on set.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { n: "60+", l: "Editorials" },
              { n: "14", l: "Covers" },
              { n: "3", l: "Continents" }
            ].map((s) => (
              <div key={s.l} className="rounded-2xl border border-ink/15 bg-cream/60 p-4 backdrop-blur">
                <div className="font-display text-4xl italic">{s.n}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] opacity-70">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div className="y2k-card relative aspect-[5/6] overflow-hidden">
            <div className="absolute inset-0 grain" />
            <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-10">
              <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
                <span>● live moodboard</span>
                <span>FW · TR / 26</span>
              </div>

              <ul className="grid grid-cols-1 gap-2 text-base font-display italic md:text-2xl">
                {moodboard.map((m, i) => (
                  <li key={m} className="flex items-center gap-3">
                    <Star className="h-3 w-3 text-ink" />
                    <span>{m}</span>
                    {i % 3 === 0 && <Heart className="h-4 w-4 text-bubblegum animate-pulse2k" />}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
                <span>refs / always evolving</span>
                <span className="rounded-full bg-ink px-3 py-1 text-cream">v.26.05</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
