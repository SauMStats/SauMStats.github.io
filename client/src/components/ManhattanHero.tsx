import { useMemo } from "react";

/**
 * Decorative, animated Manhattan plot for the home page (added 29 Dec 2026).
 * Points are simulated with a fixed seed, so the picture is identical on every visit.
 * Animation is switched off automatically for visitors who prefer reduced motion.
 */

// Small deterministic random number generator (mulberry32)
function makeRng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const WIDTH = 1000;
const HEIGHT = 200;
const PAD_X = 10;
const PAD_BOTTOM = 14;
const MAX_Y = 12; // -log10(p) at the top of the plot
const SIG = 7.3; // genome-wide significance, -log10(5e-8)

// Chromosomes with a simulated association peak: chromosome -> peak height
// (kept away from chromosomes 1–6, which sit under the profile photo in the cover banner)
const PEAKS: Record<number, number> = { 9: 9.6, 13: 11.2, 17: 8.4, 21: 6.4 };

type Pt = { x: number; y: number; chr: number; hit: boolean; delay: number };

function simulate(): Pt[] {
  const rand = makeRng(20261229);
  const pts: Pt[] = [];
  const nChr = 22;
  const perChr = 46;
  const chrWidth = (WIDTH - 2 * PAD_X) / nChr;

  for (let c = 1; c <= nChr; c++) {
    const x0 = PAD_X + (c - 1) * chrWidth;
    const peak = PEAKS[c];
    const peakPos = 0.35 + rand() * 0.3;

    for (let i = 0; i < perChr; i++) {
      const pos = (i + rand() * 0.8) / perChr;
      // Background: -log10 of a uniform p-value (exponential distribution)
      let logp = -Math.log10(Math.max(rand(), 1e-12)) * 0.9;
      if (peak) {
        // Variants near the peak are pulled up, like linkage disequilibrium around a hit
        const d = Math.abs(pos - peakPos);
        const lift = peak * Math.exp(-(d * d) / 0.004) * (0.75 + rand() * 0.25);
        logp = Math.max(logp, lift);
      }
      logp = Math.min(logp, MAX_Y - 0.3);
      const x = x0 + pos * chrWidth;
      const y = HEIGHT - PAD_BOTTOM - (logp / MAX_Y) * (HEIGHT - PAD_BOTTOM - 6);
      pts.push({ x, y, chr: c, hit: logp >= SIG, delay: (c - 1) * 45 + rand() * 300 });
    }

    // Dense cluster of correlated variants around each peak (the classic "tower")
    if (peak) {
      for (let j = 0; j < 34; j++) {
        // approximately normal offset around the peak position
        const z = (rand() + rand() + rand() - 1.5) * 0.09;
        const pos = Math.min(0.98, Math.max(0.02, peakPos + z));
        const d = Math.abs(pos - peakPos);
        let logp = peak * Math.exp(-(d * d) / 0.0035) * (0.55 + rand() * 0.45);
        logp = Math.min(Math.max(logp, rand() * 1.5), MAX_Y - 0.3);
        const x = x0 + pos * chrWidth;
        const y = HEIGHT - PAD_BOTTOM - (logp / MAX_Y) * (HEIGHT - PAD_BOTTOM - 6);
        pts.push({ x, y, chr: c, hit: logp >= SIG, delay: (c - 1) * 45 + 250 + (logp / peak) * 450 });
      }
    }
  }
  return pts;
}

type Props = {
  /** "inline" = normal figure; "cover" = fills its (relatively positioned) parent like a banner image */
  variant?: "inline" | "cover";
};

export default function ManhattanHero({ variant = "inline" }: Props) {
  const points = useMemo(simulate, []);
  const sigY = HEIGHT - PAD_BOTTOM - (SIG / MAX_Y) * (HEIGHT - PAD_BOTTOM - 6);
  const cover = variant === "cover";

  return (
    <figure className={cover ? "absolute inset-0 m-0" : "w-full"} aria-hidden={cover || undefined}>
      <style>{`
        @keyframes mh-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        .mh-pt { animation: mh-rise 700ms cubic-bezier(.2,.7,.2,1) both; transform-box: fill-box; }
        @media (prefers-reduced-motion: reduce) { .mh-pt { animation: none; } }
      `}</style>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className={cover ? "w-full h-full" : "w-full h-auto"}
        // In cover mode, fill the banner and crop the sides on narrow screens (like a background image)
        preserveAspectRatio={cover ? "xMidYMax slice" : "xMidYMid meet"}
        role="img"
        aria-label="Illustration of a Manhattan plot from a genome-wide association scan"
      >
        {/* Significance threshold */}
        <line
          x1={PAD_X} x2={WIDTH - PAD_X} y1={sigY} y2={sigY}
          className="stroke-rose-400/70 dark:stroke-rose-400/60"
          strokeWidth={1} strokeDasharray="5 4"
        />
        {/* Baseline */}
        <line
          x1={PAD_X} x2={WIDTH - PAD_X} y1={HEIGHT - PAD_BOTTOM + 3} y2={HEIGHT - PAD_BOTTOM + 3}
          className="stroke-gray-300 dark:stroke-gray-700" strokeWidth={1}
        />
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.hit ? 3.1 : 2.3}
            className={
              "mh-pt " +
              (p.hit
                ? "fill-rose-500 dark:fill-rose-400"
                : p.chr % 2
                  ? "fill-[#003366] dark:fill-sky-300"
                  : "fill-[#7aa6d6] dark:fill-sky-700")
            }
            style={{ animationDelay: `${p.delay}ms` }}
          />
        ))}
      </svg>
    </figure>
  );
}
