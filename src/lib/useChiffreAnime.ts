import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

// Fait glisser un nombre vers sa nouvelle valeur (calculateur) au lieu de le faire sauter.
// Au premier rendu, la valeur est directe : le HTML pré-rendu contient le vrai chiffre.
export function useChiffreAnime(cible: number, duree = 0.8) {
  const [valeur, setValeur] = useState(cible);
  const courant = useRef({ v: cible });

  useEffect(() => {
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduit) {
      courant.current.v = cible;
      setValeur(cible);
      return;
    }
    const tween = gsap.to(courant.current, {
      v: cible,
      duration: duree,
      ease: "power2.out",
      onUpdate: () => setValeur(courant.current.v),
    });
    return () => {
      tween.kill();
    };
  }, [cible, duree]);

  return valeur;
}
