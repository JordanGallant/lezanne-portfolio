import type { SVGProps } from "react";

export function Ladybug({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      {...rest}
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="32" cy="36" rx="24" ry="22" fill="#e6112d" />
      <path d="M32 14a22 22 0 0 0-22 22h44a22 22 0 0 0-22-22z" fill="#0a0a0a" />
      <rect x="31" y="14" width="2" height="44" fill="#0a0a0a" />
      <circle cx="20" cy="30" r="3" fill="#0a0a0a" />
      <circle cx="44" cy="30" r="3" fill="#0a0a0a" />
      <circle cx="16" cy="44" r="2.5" fill="#0a0a0a" />
      <circle cx="48" cy="44" r="2.5" fill="#0a0a0a" />
      <circle cx="28" cy="50" r="2.2" fill="#0a0a0a" />
      <circle cx="36" cy="50" r="2.2" fill="#0a0a0a" />
      <circle cx="26" cy="22" r="2" fill="#fff" />
      <circle cx="38" cy="22" r="2" fill="#fff" />
      <circle cx="26" cy="22" r="0.9" fill="#0a0a0a" />
      <circle cx="38" cy="22" r="0.9" fill="#0a0a0a" />
      <path d="M22 12c2-3 4-4 6-4M42 12c-2-3-4-4-6-4" stroke="#0a0a0a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Cloud({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 70"
      className={className}
      {...rest}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M28 56c-12 0-22-7-22-18 0-9 7-15 16-15 2-9 11-15 21-15 12 0 21 8 22 19 9 0 16 6 16 14 0 9-9 15-20 15H28z"
        fill="#fff"
        stroke="#0a0a0a"
        strokeWidth="2.5"
      />
    </svg>
  );
}

export function Star({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...rest} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 0c1 6 5 10 12 12-7 2-11 6-12 12-1-6-5-10-12-12 7-2 11-6 12-12z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Heart({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...rest} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16 28S2 18 2 10a7 7 0 0 1 14-2 7 7 0 0 1 14 2c0 8-14 18-14 18z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ChainLink({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 40" className={className} {...rest} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#fff5b8" />
          <stop offset="35%" stopColor="#f1c33b" />
          <stop offset="55%" stopColor="#8a5a0c" />
          <stop offset="80%" stopColor="#f6d35a" />
          <stop offset="100%" stopColor="#fff5b8" />
        </linearGradient>
      </defs>
      <ellipse cx="22" cy="20" rx="18" ry="13" fill="none" stroke="url(#g)" strokeWidth="6" />
      <ellipse cx="58" cy="20" rx="18" ry="13" fill="none" stroke="url(#g)" strokeWidth="6" />
    </svg>
  );
}

export function ChainBorder({ className }: { className?: string }) {
  return (
    <div className={`pointer-events-none flex w-full overflow-hidden ${className ?? ""}`}>
      <div className="ticker-track animate-marquee">
        {Array.from({ length: 30 }).map((_, i) => (
          <ChainLink key={i} className="h-8 w-16 shrink-0" />
        ))}
        {Array.from({ length: 30 }).map((_, i) => (
          <ChainLink key={`b-${i}`} className="h-8 w-16 shrink-0" />
        ))}
      </div>
    </div>
  );
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <span className={`inline-block animate-twinkle ${className ?? ""}`}>
      <Star className="h-full w-full text-bubblegum" />
    </span>
  );
}

export function Flower({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" className={className} {...rest} xmlns="http://www.w3.org/2000/svg">
      {Array.from({ length: 6 }).map((_, i) => (
        <ellipse
          key={i}
          cx="32"
          cy="14"
          rx="9"
          ry="14"
          fill="currentColor"
          transform={`rotate(${i * 60} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="7" fill="#ffd57a" />
    </svg>
  );
}
