import { useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";

// Tête de lecture : le défilement de la page se lit comme un timecode, de 00:00:00 à 00:03:00.
const DUREE_SECONDES = 180;
const deux = (n: number) => String(n).padStart(2, "0");

export function Playhead() {
  const { scrollYProgress } = useScroll();
  const progression = useSpring(scrollYProgress, { stiffness: 120, damping: 25, mass: 0.3 });
  const [timecode, setTimecode] = useState("00:00:00");

  useMotionValueEvent(progression, "change", (valeur) => {
    const s = Math.round(Math.min(1, Math.max(0, valeur)) * DUREE_SECONDES);
    setTimecode(`${deux(Math.floor(s / 3600))}:${deux(Math.floor((s % 3600) / 60))}:${deux(s % 60)}`);
  });

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progression, transformOrigin: "0% 50%" }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-primary z-50"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 flex items-center gap-2 rounded-full border border-border/60 bg-background/85 px-3 py-1.5 font-mono text-xs text-secondary shadow-lg backdrop-blur-md"
      >
        <span className="h-2 w-2 rounded-full bg-primary motion-safe:animate-pulse" />
        REC
        <span className="tabular-nums">{timecode}</span>
      </div>
    </>
  );
}
