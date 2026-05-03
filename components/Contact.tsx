"use client";

import { ChainBorder, Cloud, Heart, Ladybug, Sparkle } from "./Motifs";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-5 py-24 md:px-10">
      <div className="absolute inset-0 bg-holo-gradient opacity-60" />
      <div className="absolute inset-0 grain" />

      <Cloud className="absolute left-[6%] top-[14%] h-16 w-28 animate-float" />
      <Cloud className="absolute right-[10%] top-[60%] h-14 w-24 animate-float" style={{ animationDelay: "1.2s" }} />
      <Ladybug className="absolute right-[20%] top-[18%] h-12 w-12 animate-wobble" />
      <Ladybug className="absolute left-[10%] bottom-[18%] h-9 w-9 -rotate-12" />
      <Heart className="absolute right-[8%] top-[30%] h-10 w-10 text-bubblegum animate-pulse2k" />
      <Sparkle className="absolute left-[40%] top-[12%] h-5 w-5" />
      <Sparkle className="absolute right-[36%] bottom-[16%] h-6 w-6" />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <span className="pill">[06] Contact</span>
        <h2 className="mt-6 font-display text-[14vw] leading-[0.85] md:text-[10vw]">
          Let&apos;s build a&nbsp;
          <span className="holo-text">world</span>.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed opacity-80">
          For bookings, press, and collaborations. Please include scope, dates,
          locations, and references — gets you a faster reply.
        </p>

        <form
          action="mailto:hello@lezanne.studio"
          method="POST"
          encType="text/plain"
          className="mx-auto mt-12 grid max-w-2xl gap-3 text-left"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              name="name"
              placeholder="Your name"
              className="rounded-2xl border border-ink/30 bg-cream/70 px-5 py-4 font-mono text-sm uppercase tracking-[0.18em] backdrop-blur outline-none focus:bg-cream"
            />
            <input
              required
              name="email"
              type="email"
              placeholder="Email"
              className="rounded-2xl border border-ink/30 bg-cream/70 px-5 py-4 font-mono text-sm uppercase tracking-[0.18em] backdrop-blur outline-none focus:bg-cream"
            />
          </div>
          <select
            name="type"
            className="rounded-2xl border border-ink/30 bg-cream/70 px-5 py-4 font-mono text-sm uppercase tracking-[0.18em] backdrop-blur outline-none focus:bg-cream"
            defaultValue=""
          >
            <option value="" disabled>
              Project type
            </option>
            <option>Editorial</option>
            <option>Music video / tour</option>
            <option>Brand campaign</option>
            <option>Personal / press</option>
            <option>Other</option>
          </select>
          <textarea
            required
            name="message"
            rows={5}
            placeholder="Tell me about it…"
            className="rounded-2xl border border-ink/30 bg-cream/70 px-5 py-4 font-mono text-sm uppercase tracking-[0.18em] backdrop-blur outline-none focus:bg-cream"
          />
          <button
            type="submit"
            className="mt-2 rounded-full bg-ink px-6 py-4 font-mono text-[11px] uppercase tracking-[0.22em] text-cream transition hover:scale-[1.02]"
          >
            Send → hello@lezanne.studio
          </button>
        </form>

        <div className="mx-auto mt-12 flex max-w-xl flex-wrap justify-center gap-2">
          {[
            { l: "Instagram", h: "https://instagram.com/lezanne" },
            { l: "Are.na", h: "https://are.na/lezanne" },
            { l: "Email", h: "mailto:hello@lezanne.studio" },
            { l: "Agent / EU", h: "mailto:agent@lezanne.studio" }
          ].map((s) => (
            <a
              key={s.l}
              href={s.h}
              className="rounded-full border border-ink/30 bg-cream/70 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.22em] transition hover:bg-ink hover:text-cream"
            >
              {s.l} ↗
            </a>
          ))}
        </div>
      </div>

      <ChainBorder className="absolute bottom-0 left-0 right-0" />
    </section>
  );
}
