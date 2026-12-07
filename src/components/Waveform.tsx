import { motion, useReducedMotion } from "framer-motion";

// Séparateur : une forme d'onde. Les hauteurs sont calculées (pas de hasard), donc identiques à chaque rendu.
const NB_BARRES = 72;
const hauteurs = [...Array(NB_BARRES).keys()].map((i) =>
  Math.round(14 + 86 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21 + 1))),
);

export function Waveform() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="mx-auto max-w-6xl px-6 lg:px-10 py-8">
      <svg viewBox={`0 0 ${NB_BARRES * 10} 100`} preserveAspectRatio="none" className="h-14 w-full">
        {hauteurs.map((h, i) => (
          <motion.rect
            key={i}
            x={i * 10 + 2}
            y={50 - h / 2}
            width={6}
            height={h}
            rx={3}
            className={i % 2 === 0 ? "fill-primary" : "fill-primary/45"}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            animate={reduce ? undefined : { scaleY: [1, 0.5, 1] }}
            transition={{ duration: 1.8 + (i % 5) * 0.3, repeat: Infinity, delay: i * 0.05, ease: "easeInOut" }}
          />
        ))}
      </svg>
    </div>
  );
}
