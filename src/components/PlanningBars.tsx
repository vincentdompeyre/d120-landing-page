import { motion, useReducedMotion } from "framer-motion";

// Décor de l'accroche : un planning de studios, comme dans l'ERP, avec une tête de lecture qui le parcourt.
const pistes = [
  { nom: "V2", debut: 8, largeur: 46, couleur: "bg-primary" },
  { nom: "V3", debut: 30, largeur: 38, couleur: "bg-secondary/80" },
  { nom: "V4", debut: 12, largeur: 30, couleur: "bg-primary/60" },
  { nom: "V5", debut: 44, largeur: 40, couleur: "bg-primary" },
  { nom: "V6", debut: 20, largeur: 52, couleur: "bg-secondary/60" },
  { nom: "V7", debut: 6, largeur: 24, couleur: "bg-accent" },
];

export function PlanningBars() {
  const reduce = useReducedMotion();
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-0 top-28 hidden w-[32%] pr-10 xl:block 2xl:pr-16"
    >
      <div className="relative space-y-3">
        {pistes.map((piste, i) => (
          <div key={piste.nom} className="flex items-center gap-4">
            <span className="w-6 font-mono text-xs text-secondary/85">{piste.nom}</span>
            <div className="relative h-9 flex-1 rounded-md bg-border/30">
              <motion.div
                className={`absolute inset-y-0 rounded-md ${piste.couleur}`}
                style={{ left: `${piste.debut}%`, width: `${piste.largeur}%`, transformOrigin: "0% 50%" }}
                initial={{ scaleX: reduce ? 1 : 0, opacity: reduce ? 1 : 0.4 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: reduce ? 0 : 0.5 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        ))}
        <motion.div
          className="absolute -bottom-3 -top-3 w-px bg-primary"
          style={{ left: "calc(2.5rem + 36%)" }}
          animate={reduce ? undefined : { x: [0, 150, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="absolute -left-1 -top-1 h-2.5 w-2.5 rounded-full bg-primary" />
        </motion.div>
      </div>
    </div>
  );
}
