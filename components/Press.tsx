const press = [
  { name: "Vogue ME", year: "2025", note: "Cover styling — March issue" },
  { name: "i-D", year: "2025", note: "Y2K revival editorial" },
  { name: "Dazed", year: "2024", note: "Profile — 30 under 30" },
  { name: "Highsnobiety", year: "2024", note: "Tour wardrobe interview" },
  { name: "AnOther", year: "2024", note: "Editor's pick — SS24" },
  { name: "WWD", year: "2023", note: "South African talent feature" }
];

const clients = [
  "Tommy Hilfiger",
  "PUMA",
  "Adidas",
  "i-D",
  "Vogue ME",
  "Tyla",
  "Nasty C",
  "Dazed",
  "Doja Cat",
  "Highsnobiety",
  "WAH",
  "Acne Studios"
];

export default function Press() {
  return (
    <section id="press" className="relative bg-ink px-5 py-24 text-cream md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="pill border-cream/30 bg-cream/10 text-cream">[04] Press</span>
          <h2 className="mt-4 font-display text-6xl italic md:text-8xl">
            <span className="holo-text">Featured</span> in
          </h2>

          <ul className="mt-10 divide-y divide-cream/15">
            {press.map((p) => (
              <li key={p.name} className="flex items-baseline justify-between py-4">
                <span className="font-display text-2xl italic md:text-3xl">{p.name}</span>
                <div className="text-right">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-70">
                    {p.year}
                  </div>
                  <div className="text-sm opacity-90">{p.note}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <span className="pill border-cream/30 bg-cream/10 text-cream">[05] Clients</span>
          <div className="mt-6 flex flex-wrap gap-3">
            {clients.map((c) => (
              <span
                key={c}
                className="rounded-full border border-cream/25 px-5 py-3 font-display text-2xl italic transition hover:bg-cream hover:text-ink md:text-3xl"
                data-cursor="hover"
              >
                {c}
              </span>
            ))}
          </div>

          <blockquote className="mt-12 rounded-[28px] border border-cream/20 bg-cream/5 p-8 backdrop-blur">
            <p className="font-display text-2xl italic leading-snug md:text-4xl">
              &ldquo;She doesn&apos;t just dress people, she dresses the air around
              them. Every time I&apos;m on her set, the room shifts.&rdquo;
            </p>
            <footer className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] opacity-70">
              — Photographer, AnOther feature
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
