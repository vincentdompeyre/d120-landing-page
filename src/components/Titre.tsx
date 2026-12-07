import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

// Titre de section : les mots apparaissent un à un, et le groupe de mots `accent` passe en italique serif orange.
const base = "text-3xl md:text-4xl lg:text-5xl font-medium leading-tight";

export function Titre({
  texte,
  accent,
  className = "",
}: {
  texte: string;
  accent?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  // On observe le titre entier : les mots, cachés hors de leur cadre, ne seraient jamais détectés.
  const ref = useRef<HTMLHeadingElement>(null);
  const visible = useInView(ref, { once: true, amount: "some" });
  const debut = accent ? texte.indexOf(accent) : -1;
  const parties =
    accent && debut >= 0
      ? [
          { t: texte.slice(0, debut), accent: false },
          { t: accent, accent: true },
          { t: texte.slice(debut + accent.length), accent: false },
        ]
      : [{ t: texte, accent: false }];

  let rang = 0;
  return (
    <h2 ref={ref} className={`${base} ${className}`}>
      {parties.map((partie, p) =>
        partie.t.split(/(\s+)/).map((mot, i) =>
          /^\s*$/.test(mot) ? (
            mot
          ) : (
            <span key={`${p}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
              <motion.span
                className={`inline-block ${partie.accent ? "font-serif italic font-normal text-primary text-[1.12em] leading-[1.05]" : ""}`}
                initial={{ y: reduce ? "0%" : "115%" }}
                animate={{ y: visible || reduce ? "0%" : "115%" }}
                transition={{ duration: 0.75, delay: 0.05 * rang++, ease: [0.22, 1, 0.36, 1] }}
              >
                {mot}
              </motion.span>
            </span>
          ),
        ),
      )}
    </h2>
  );
}
