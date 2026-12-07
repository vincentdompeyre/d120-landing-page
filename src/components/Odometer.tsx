import { motion } from "framer-motion";

// Chiffres qui roulent comme un compteur mécanique. Le texte réel reste dans le HTML (lecteurs d'écran, robots).
const CHIFFRES = [...Array(20).keys()].map((i) => i % 10);

function Colonne({ chiffre, rang }: { chiffre: number; rang: number }) {
  return (
    <span className="relative inline-block h-[1em] overflow-hidden align-bottom" aria-hidden>
      <span className="invisible block h-[1em] leading-[1em]">{chiffre}</span>
      <motion.span
        className="absolute left-0 top-0 flex flex-col"
        initial={{ y: "0em" }}
        whileInView={{ y: `${-(10 + chiffre)}em` }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 1.5 + rang * 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        {CHIFFRES.map((c, i) => (
          <span key={i} className="block h-[1em] leading-[1em]">
            {c}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function Odometer({ texte, className }: { texte: string; className?: string }) {
  let rang = 0;
  return (
    <span className={className}>
      <span className="sr-only">{texte}</span>
      <span aria-hidden className="inline-flex whitespace-pre">
        {[...texte].map((caractere, i) =>
          /\d/.test(caractere) ? (
            <Colonne key={i} chiffre={Number(caractere)} rang={rang++} />
          ) : (
            <span key={i}>{caractere}</span>
          ),
        )}
      </span>
    </span>
  );
}
