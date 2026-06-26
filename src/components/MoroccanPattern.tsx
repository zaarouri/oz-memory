"use client";

import { motion } from "framer-motion";

type MoroccanPatternProps = {
  className?: string;
  opacity?: number;
};

export function MoroccanPattern({ className = "", opacity = 0.06 }: MoroccanPatternProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <svg
        className="absolute inset-0 h-full w-full"
        style={{ opacity }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="zellige"
            x="0"
            y="0"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M40 0 L80 40 L40 80 L0 40 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.8"
              className="text-gold"
            />
            <circle cx="40" cy="40" r="6" fill="none" stroke="currentColor" strokeWidth="0.6" className="text-gold" />
            <path
              d="M40 10 L70 40 L40 70 L10 40 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-morocco-green"
            />
            <path d="M0 0 L20 20 M60 0 L80 20 M0 60 L20 80 M60 60 L80 80" stroke="currentColor" strokeWidth="0.4" className="text-gold/60" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#zellige)" />
      </svg>
    </div>
  );
}

export function MoroccanStar({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 100 100"
      className={`text-gold ${className}`}
      initial={{ rotate: 0 }}
      animate={{ rotate: 360 }}
      transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
      aria-hidden
    >
      {[0, 72, 144, 216, 288].map((angle) => (
        <polygon
          key={angle}
          points="50,5 61,38 95,38 68,59 79,91 50,72 21,91 32,59 5,38 39,38"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          opacity="0.35"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      <polygon
        points="50,15 58,38 82,38 63,52 71,75 50,62 29,75 37,52 18,38 42,38"
        fill="currentColor"
        opacity="0.15"
      />
    </motion.svg>
  );
}

export function MoroccanDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/50 to-gold/20" />
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-gold shrink-0">
        <path
          d="M12 2 L14 9 L21 9 L15.5 13.5 L17.5 21 L12 16.5 L6.5 21 L8.5 13.5 L3 9 L10 9 Z"
          fill="currentColor"
          opacity="0.7"
        />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/50 to-gold/20" />
    </div>
  );
}

export function MoroccanArchFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute -inset-1 rounded-t-[3rem] rounded-b-2xl border border-gold/20 bg-gradient-to-b from-gold/5 to-transparent pointer-events-none" />
      <div className="absolute top-0 inset-x-8 h-16 border-t-2 border-x-2 border-gold/30 rounded-t-[4rem] pointer-events-none" />
      {children}
    </div>
  );
}
