import { Heart, Ladybug, Star } from "./Motifs";

type Project = {
  title: string;
  client: string;
  year: string;
  tags: string[];
  hue: string;
  motif: "ladybug" | "heart" | "star";
};

const projects: Project[] = [
  {
    title: "CHROME ANGEL",
    client: "i-D Magazine",
    year: "26",
    tags: ["Editorial", "10 looks", "Y2K"],
    hue: "from-bubblegum/80 via-violet2k/70 to-sky2k/80",
    motif: "ladybug"
  },
  {
    title: "GLOSS // GHOST",
    client: "PUMA × WAH",
    year: "25",
    tags: ["Campaign", "Lookbook"],
    hue: "from-acid/80 via-sky2k/70 to-cream/90",
    motif: "star"
  },
  {
    title: "BABY ON GOD",
    client: "Tyla — Music Video",
    year: "25",
    tags: ["Music", "8 wardrobes"],
    hue: "from-violet2k/80 via-bubblegum/70 to-acid/70",
    motif: "heart"
  },
  {
    title: "SUGAR INTERNET",
    client: "Self-published Zine",
    year: "24",
    tags: ["Print", "Direction"],
    hue: "from-sky2k/80 via-cream/70 to-bubblegum/80",
    motif: "ladybug"
  },
  {
    title: "MOTOROLA FLIP",
    client: "Vogue ME",
    year: "24",
    tags: ["Editorial", "Cover"],
    hue: "from-chrome/80 via-sky2k/60 to-violet2k/80",
    motif: "star"
  },
  {
    title: "CLOUDS, BUT MEAN",
    client: "Tommy Hilfiger",
    year: "24",
    tags: ["Campaign", "On set"],
    hue: "from-cream/80 via-acid/60 to-bubblegum/70",
    motif: "heart"
  }
];

function Motif({ kind, className }: { kind: Project["motif"]; className?: string }) {
  if (kind === "ladybug") return <Ladybug className={className} />;
  if (kind === "heart") return <Heart className={`${className} text-bubblegum`} />;
  return <Star className={`${className} text-ink`} />;
}

export default function Work() {
  return (
    <section id="work" className="relative px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-6">
          <div>
            <span className="pill">[01] Selected Work</span>
            <h2 className="mt-4 font-display text-6xl italic md:text-8xl">
              Recent <span className="holo-text">obsessions</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="hidden font-mono text-[11px] uppercase tracking-[0.22em] underline-offset-4 hover:underline md:inline"
          >
            Full archive on request →
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[28px] border border-ink/15 p-5"
              data-cursor="hover"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${p.hue} transition-transform duration-700 group-hover:scale-110`}
              />
              <div className="absolute inset-0 grain" />

              <Motif
                kind={p.motif}
                className="absolute right-6 top-6 h-12 w-12 animate-float opacity-90 transition-transform duration-500 group-hover:rotate-12"
              />

              <div className="relative z-10 flex justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
                <span>0{i + 1} / 0{projects.length}</span>
                <span>{p.year}</span>
              </div>

              <div className="relative z-10">
                <h3 className="font-display text-3xl italic md:text-4xl">{p.title}</h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] opacity-80">
                  {p.client}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-ink/30 bg-cream/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] backdrop-blur"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
