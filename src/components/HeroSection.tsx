import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { AnimatedCounter } from "./AnimatedCounter";
import { HeroSunburst } from "./HeroSunburst";

interface HeroSectionProps {
  onStart: () => void;
}

export const HeroSection = ({ onStart }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  return (
    <section ref={sectionRef} className="relative isolate min-h-screen flex flex-col items-center justify-start pt-8 sm:justify-center sm:py-16 px-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center w-full max-w-5xl relative z-10"
      >
        <h1 className="relative isolate inline-block text-left text-foreground">
          <span className="relative z-10 block font-poster text-[clamp(5.5rem,27vw,13rem)]">TAX</span>
          <span className="relative block font-poster text-[clamp(3.3rem,16.2vw,9.5rem)]">
            <HeroSunburst progress={scrollYProgress} />
            <span className="relative z-10">FLORIDA</span>
          </span>
          <span className="relative z-10 block font-display text-[clamp(3.3rem,15.6vw,8.75rem)] leading-[0.92]">BILLIONAIRES</span>
          <span className="relative z-10 flex items-baseline gap-[0.25em] mt-2 font-display text-[clamp(1.9rem,8.6vw,4.75rem)] leading-none">
            <span className="font-script text-[0.85em]">to</span>
            FUND OUR FUTURE
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 mb-6"
        >
          <p className="text-muted-foreground text-base sm:text-lg mb-2">
            More than a dozen moved to Florida in recent years.
          </p>
          <p className="text-muted-foreground text-lg mb-2">
            Their combined wealth:
          </p>
          <div className="font-poster text-6xl md:text-8xl text-foreground">
            <AnimatedCounter end={1.4} prefix="$" suffix="T" decimals={1} />
          </div>
          <a href="https://archive.ph/vElAc" target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground text-xs mt-3 transition-colors">
            🔗 <span className="underline">Source</span>
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-muted-foreground max-w-2xl mx-auto mb-10 text-sm sm:text-lg px-2 leading-relaxed"
        >
          How could a tax on 138 billionaires fund Florida's future?
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          className="bg-primary text-primary-foreground font-display text-2xl sm:text-3xl px-8 sm:px-12 py-4 sm:py-5 rounded-full hover:brightness-110 transition-all"
        >
          LEARN MORE →
        </motion.button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="mt-10 text-muted-foreground text-sm flex flex-col items-center gap-2"
      >
        <span>or scroll to explore</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  );
};
