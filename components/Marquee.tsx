import { Star } from "./Motifs";

type Props = {
  items: string[];
  reverse?: boolean;
  className?: string;
  variant?: "ink" | "chrome" | "holo";
};

export default function Marquee({ items, reverse, className, variant = "ink" }: Props) {
  const loop = [...items, ...items, ...items];
  const bg =
    variant === "chrome"
      ? "bg-chrome-gradient text-ink"
      : variant === "holo"
      ? "bg-holo-gradient text-ink"
      : "bg-ink text-cream";

  return (
    <div className={`relative overflow-hidden border-y border-ink/15 ${bg} ${className ?? ""}`}>
      <div
        className={`ticker-track py-4 ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}
        style={{ willChange: "transform" }}
      >
        {loop.map((it, i) => (
          <div
            key={i}
            className="flex shrink-0 items-center gap-6 px-6 font-display text-4xl italic md:text-6xl"
          >
            <span>{it}</span>
            <Star className="h-5 w-5 text-current" />
          </div>
        ))}
      </div>
    </div>
  );
}
