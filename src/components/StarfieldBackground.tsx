import React, { useMemo } from 'react';

interface StarPoint {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
}

export const StarfieldBackground: React.FC = () => {
  const stars = useMemo<StarPoint[]>(() => {
    const generated: StarPoint[] = [];
    for (let i = 0; i < 85; i++) {
      // Deterministic pseudo-random distribution to avoid layout shift
      const seed1 = ((i * 73 + 19) % 100) + ((i % 7) * 0.13);
      const seed2 = ((i * 41 + 53) % 100) + ((i % 5) * 0.17);
      const size = i % 9 === 0 ? 3 : i % 3 === 0 ? 2 : 1.5;
      generated.push({
        id: i,
        left: `${Math.min(99, seed1).toFixed(2)}%`,
        top: `${Math.min(99, seed2).toFixed(2)}%`,
        size,
        duration: `${3 + (i % 5)}s`,
        delay: `${(i % 7) * 0.55}s`,
        opacity: 0.35 + (i % 6) * 0.1,
      });
    }
    return generated;
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-300"
    >
      {/* Subtle cosmic radial atmosphere in dark mode, clean sky wash in light mode */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-indigo-50/40 to-slate-100 dark:from-[#050814] dark:via-[#090F24] dark:to-[#060916]" />

      {/* Blue-indigo-violet cosmic nebula wash */}
      <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-600/15" />
      <div className="absolute top-1/3 -right-32 h-[480px] w-[480px] rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-600/15" />
      <div className="absolute -bottom-32 left-10 h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-600/12" />

      {/* Animated starfield (prominent in dark mode, very subtle in light mode) */}
      <div className="absolute inset-0 opacity-15 dark:opacity-100">
        {stars.map((star) => (
          <span
            key={star.id}
            className="star-twinkle absolute rounded-full bg-indigo-500 dark:bg-white"
            style={
              {
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
                '--twinkle-duration': star.duration,
                '--twinkle-delay': star.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
};
