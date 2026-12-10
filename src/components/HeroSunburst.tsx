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

function CutoutRay({ d, index, progress, reducedMotion, highlight = false }: {
  d: string; index: number; progress: MotionValue<number>; reducedMotion: boolean; highlight?: boolean;
}) {
  const rotate = useTransform(progress, [0, 0.3, 1], [0, (index - 3) * 1.3, (index - 3) * 1.6]);
  return <motion.path d={d} data-testid={highlight ? undefined : "hero-sun-ray"} style={reducedMotion ? undefined : { rotate, transformOrigin: "0px 0px" }} />;
}

export function HeroSunburst({ progress }: { progress: MotionValue<number> }) {
  const reducedMotion = useReducedMotion();
  const id = useId().replace(/:/g, "");
  const rotateX = useTransform(progress, [0, 0.3, 1], [0, 16, 22]);
  const rotateY = useTransform(progress, [0, 0.3, 1], [0, -10, -14]);
  const rotateZ = useTransform(progress, [0, 0.3, 1], [0, -4, -5]);
  const scale = useTransform(progress, [0, 0.3, 1], [1, 1.08, 1.12]);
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
            <stop offset="0.5" stopColor="hsl(var(--foreground))" stopOpacity="0.35" />
            <stop offset="1" stopColor="hsl(var(--foreground))" stopOpacity="0" />
          </motion.linearGradient>
          <radialGradient id={`${id}-glow`}>
            <stop stopColor="hsl(var(--foreground))" stopOpacity="0.6" />
            <stop offset="1" stopColor="hsl(var(--foreground))" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g fill="hsl(var(--rally))">
          {rays.map((d, i) => <CutoutRay key={i} d={d} index={i} progress={progress} reducedMotion={!!reducedMotion} />)}
          <path d={sun} />
        </g>
        {!reducedMotion && <g fill={`url(#${id}-sweep)`}>
          {rays.map((d, i) => <CutoutRay key={i} d={d} index={i} progress={progress} reducedMotion={false} highlight />)}
          <path d={sun} />
        </g>}
        {!reducedMotion && <motion.ellipse cx="0" cy="-120" rx="520" ry="320" fill={`url(#${id}-glow)`} style={{ opacity: glow }} />}
      </motion.svg>
    </span>
  );
}