import { Sparkle } from "./Motifs";

export default function Footer() {
  return (
    <footer className="relative bg-ink px-5 py-12 text-cream md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Sparkle className="h-4 w-4" />
            <span className="font-display text-3xl italic">Lezanne</span>
          </div>
          <p className="mt-3 max-w-sm text-sm opacity-70">
            Wardrobe stylist. Y2K-inflected world building for editorials, music,
            and brand campaigns.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-12 gap-y-2 font-mono text-[11px] uppercase tracking-[0.22em] opacity-80">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#press">Press</a>
          <a href="#contact">Contact</a>
          <a href="https://instagram.com/lezanne">Instagram ↗</a>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-cream/15 pt-6 text-[10px] uppercase tracking-[0.22em] opacity-60 md:flex-row md:justify-between">
        <span>© {new Date().getFullYear()} Lezanne Studio. All rights reserved.</span>
        <span>Site by ★ — built in Cape Town with love & ladybugs</span>
      </div>
    </footer>
  );
}
