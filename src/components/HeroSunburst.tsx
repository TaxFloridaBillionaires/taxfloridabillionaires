import { motion, MotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useId } from "react";

// Seven separate wedges stay countable even when their ends leave the screen.
const rays = Array.from({ length: 7 }, (_, i) => {
  const angle = (12 + i * 26) * Math.PI / 180;
  const point = (radius: number, offset: number) =>
    `${Math.cos(angle + offset) * radius},${-Math.sin(angle + offset) * radius}`;
  return `M ${point(124, -0.025)} L ${point(2200, -0.065)} L ${point(2200, 0.065)} L ${point(124, 0.025)} Z`;
});

export function HeroSunburst({ progress }: { progress: MotionValue<number> }) {
  const reducedMotion = useReducedMotion();
  const id = useId().replace(/:/g, "");
  const rotateX = useTransform(progress, [0, 0.3, 1], [0, 35, 48]);
  const rotateY = useTransform(progress, [0, 0.3, 1], [-8, 16, 20]);
  const rotateZ = useTransform(progress, [0, 0.3, 1], [0, 7, 9]);
  const scale = useTransform(progress, [0, 0.3, 1], [1, 1.15, 1.2]);
  const sweepStart = useTransform(progress, [0, 0.16, 0.35], [-3200, -450, 1800]);
  const sweepEnd = useTransform(progress, [0, 0.16, 0.35], [-2400, 350, 2600]);
  const glow = useTransform(progress, [0, 0.12, 0.22, 0.4], [0, 0.12, 0.46, 0]);

  return (
    <span className="hero-sun-anchor" aria-hidden="true" data-testid="hero-sunburst">
      <motion.svg
        viewBox="-100 -100 200 100"
        className="hero-sun-art"
        data-testid="hero-sun-art"
        style={reducedMotion ? undefined : { rotateX, rotateY, rotateZ, scale }}
      >
        <defs>
          <motion.linearGradient id={`${id}-sweep`} gradientUnits="userSpaceOnUse" x1={sweepStart} x2={sweepEnd} y1="-900" y2="0">
            <stop offset="0" stopColor="hsl(var(--foreground))" stopOpacity="0" />
            <stop offset="0.5" stopColor="hsl(var(--foreground))" stopOpacity="0.9" />
            <stop offset="1" stopColor="hsl(var(--foreground))" stopOpacity="0" />
          </motion.linearGradient>
          <radialGradient id={`${id}-glow`}>
            <stop stopColor="hsl(var(--foreground))" stopOpacity="0.6" />
            <stop offset="1" stopColor="hsl(var(--foreground))" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="fill-primary">
          {rays.map((d, i) => <path key={i} d={d} data-testid="hero-sun-ray" />)}
          <path d="M -100 0 A 100 100 0 0 1 100 0 Z" />
        </g>
        {!reducedMotion && <g fill={`url(#${id}-sweep)`}>
          {rays.map((d, i) => <path key={i} d={d} />)}
          <path d="M -100 0 A 100 100 0 0 1 100 0 Z" />
        </g>}
        {!reducedMotion && <motion.ellipse cx="0" cy="-120" rx="520" ry="320" fill={`url(#${id}-glow)`} style={{ opacity: glow }} />}
      </motion.svg>
    </span>
  );
}