import { motion, MotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useId } from "react";

// Seven individually curved cutouts remain distinct beyond the screen edges.
const rays = Array.from({ length: 7 }, (_, i) => {
  const angle = (12 + i * 26) * Math.PI / 180;
  const width = [4.5, 5.5, 4, 6, 4.6, 5.8, 4.8][i] * Math.PI / 180;
  const point = (radius: number, offset: number) =>
    `${Math.cos(angle + offset) * radius},${-Math.sin(angle + offset) * radius}`;
  return `M ${point(112, -width)} C ${point(616, -width - 0.052)} ${point(1430, -width + 0.035)} ${point(2200, -0.017)} Q ${point(2277, 0)} ${point(2200, width)} C ${point(1430, width + 0.087)} ${point(550, width - 0.035)} ${point(112, width)} Z`;
});

const sun = "M -100 0 C -108 -56 -55 -105 0 -100 C 59 -106 108 -51 100 0 Z";

export function HeroSunburst({ progress, left }: { progress: MotionValue<number>; left?: string }) {
  const reducedMotion = useReducedMotion();
  const id = useId().replace(/:/g, "");
  // Move only the light band: the seven cutouts never transform.
  const sweepStart = useTransform(progress, [0, 0.18], [-495, 255]);
  const sweepEnd = useTransform(progress, [0, 0.18], [-405, 345]);
  const shineOpacity = useTransform(progress, [0, 0.005], [0, 1]);

  return (
    <span className="hero-sun-anchor" style={left ? { left } : undefined} aria-hidden="true" data-testid="hero-sunburst">
      <motion.svg
        viewBox="-100 -100 200 100"
        className="hero-sun-art"
        data-testid="hero-sun-art"
      >
        <defs>
          <motion.linearGradient id={`${id}-sweep`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={sweepStart} y2={sweepEnd} data-testid="hero-sun-shine">
            <stop offset="0" stopColor="hsl(var(--foreground))" stopOpacity="0" />
            <stop offset="0.5" stopColor="hsl(var(--foreground))" stopOpacity="0.9" />
            <stop offset="1" stopColor="hsl(var(--foreground))" stopOpacity="0" />
          </motion.linearGradient>
        </defs>
        <g fill="hsl(var(--rally))">
          {rays.map((d, i) => <path key={i} d={d} data-testid="hero-sun-ray" />)}
          <path d={sun} />
        </g>
        {!reducedMotion && <motion.g fill={`url(#${id}-sweep)`} style={{ opacity: shineOpacity }} data-testid="hero-sun-shine-layer">
          {rays.map((d, i) => <path key={i} d={d} />)}
          <path d={sun} />
        </motion.g>}
      </motion.svg>
    </span>
  );
}