import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";

// Grand numéro de section en contour : décor éditorial, ignoré des lecteurs d'écran.
// Il monte plus lentement que le texte au défilement (parallaxe).
export function Numero({ n }: { n: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGsap(ref, () => {
    gsap.fromTo(
      ref.current,
      { yPercent: 35 },
      {
        yPercent: -35,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });

  return (
    <span
      ref={ref}
      aria-hidden
      className="mb-4 block select-none font-display text-6xl lg:text-7xl font-medium leading-none text-transparent opacity-80"
      style={{ WebkitTextStroke: "1.5px var(--color-primary)" }}
    >
      {n}
    </span>
  );
}
