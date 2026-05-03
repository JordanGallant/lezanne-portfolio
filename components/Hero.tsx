"use client";

import { useEffect, useRef } from "react";
import { Cloud, Heart, Ladybug, Sparkle, Star, Flower } from "./Motifs";

export default function Hero() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!wrap.current) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      wrap.current.style.setProperty("--mx", x.toString());
      wrap.current.style.setProperty("--my", y.toString());
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      id="top"
      ref={wrap}
      className="relative min-h-[100svh] overflow-hidden pt-24"
      style={{ ["--mx" as string]: 0, ["--my" as string]: 0 }}
    >
      <div className="absolute inset-0 grain pointer-events-none" />

      {/* Blobs */}
      <div
        className="blob absolute left-[-10%] top-[10%] h-[420px] w-[420px] rounded-full bg-bubblegum"
        style={{ transform: "translate3d(calc(var(--mx)*-20px), calc(var(--my)*-15px), 0)" }}
      />
      <div
        className="blob absolute right-[-8%] top-[20%] h-[460px] w-[460px] rounded-full bg-sky2k"
        style={{ transform: "translate3d(calc(var(--mx)*22px), calc(var(--my)*18px), 0)" }}
      />
      <div
        className="blob absolute bottom-[-15%] left-[30%] h-[520px] w-[520px] rounded-full bg-acid"
        style={{ transform: "translate3d(calc(var(--mx)*10px), calc(var(--my)*-22px), 0)" }}
      />

      {/* floating motifs */}
      <Cloud className="absolute left-[6%] top-[16%] h-16 w-28 animate-float opacity-90" />
      <Cloud
        className="absolute right-[10%] top-[28%] h-20 w-32 animate-float opacity-80"
        style={{ animationDelay: "1.5s" }}
      />
      <Cloud
        className="absolute left-[40%] top-[8%] h-12 w-20 animate-float opacity-70"
        style={{ animationDelay: "0.8s" }}
      />
      <Ladybug className="absolute right-[14%] top-[58%] h-12 w-12 animate-wobble" />
      <Ladybug className="absolute left-[8%] top-[68%] h-9 w-9 -rotate-12 animate-float" />
      <Flower className="absolute right-[6%] top-[14%] h-10 w-10 animate-spin30 text-bubblegum" />
      <Flower className="absolute left-[20%] bottom-[12%] h-14 w-14 animate-spin30 text-violet2k" />
      <Heart className="absolute right-[28%] top-[12%] h-6 w-6 text-bubblegum animate-pulse2k" />
      <Heart className="absolute left-[12%] bottom-[26%] h-5 w-5 text-bubblegum animate-pulse2k" />

      <Sparkle className="absolute left-[30%] top-[26%] h-6 w-6" />
      <Sparkle className="absolute right-[20%] top-[42%] h-4 w-4" />
      <Sparkle className="absolute left-[58%] bottom-[18%] h-7 w-7" />

      <div className="relative z-10 mx-auto flex min-h-[80svh] max-w-7xl flex-col justify-end px-5 pb-16 md:px-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="pill">
            <span className="h-1.5 w-1.5 rounded-full bg-bubblegum" /> Available — SS26
          </span>
          <span className="pill">Cape Town · Paris · NYC</span>
          <span className="pill">Editorial / Music / Brand</span>
        </div>

        <h1 className="mt-8 font-display text-[14vw] leading-[0.85] md:text-[10vw]">
          <span className="block italic">Lezanne</span>
          <span className="block">
            dresses the&nbsp;
            <span className="chrome-text">future</span>
          </span>
          <span className="block italic">
            in <span className="holo-text">Y2K</span> bones.
          </span>
        </h1>

        <div className="mt-10 grid grid-cols-1 items-end gap-6 md:grid-cols-3">
          <p className="max-w-md text-base leading-relaxed opacity-80 md:col-span-2">
            Wardrobe stylist building cinematic, character-first worlds for editorials,
            music videos, lookbooks and brand campaigns. References live somewhere
            between Destiny&apos;s Child tour wardrobe, ladybugs on a wet windowpane,
            chrome motorola flips, and a cloudy summer afternoon.
          </p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a
              href="#work"
              className="rounded-full bg-ink px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-cream transition hover:scale-[1.04]"
            >
              See the work →
            </a>
            <a
              href="#contact"
              className="rounded-full border border-ink/40 bg-cream/40 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] backdrop-blur transition hover:bg-cream"
            >
              Inquire
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
