import { useRef } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";

// Titre de section : à l'arrivée à l'écran, les mots montent un à un (GSAP SplitText), et le groupe de mots
// `accent` est en italique serif orange. Le texte complet reste dans le HTML (robots, lecteurs d'écran).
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
  const ref = useRef<HTMLHeadingElement>(null);

  useGsap(ref, () => {
    const titre = ref.current!;
    SplitText.create(titre, {
      type: "lines,words",
      mask: "lines",
      autoSplit: true, // redécoupe au redimensionnement et au chargement des polices
      onSplit(decoupe) {
        gsap.set(titre, { autoAlpha: 1 });
        return gsap.from(decoupe.words, {
          yPercent: 115,
          duration: 0.85,
          ease: "power4.out",
          stagger: 0.05,
          scrollTrigger: { trigger: titre, start: "top 88%", once: true },
        });
      },
    });
  });

  const debut = accent ? texte.indexOf(accent) : -1;
  return (
    <h2 ref={ref} className={`gsap-cache ${base} ${className}`}>
      {accent && debut >= 0 ? (
        <>
          {texte.slice(0, debut)}
          <span className="font-serif italic font-normal text-primary text-[1.12em] leading-[1.05]">
            {accent}
          </span>
          {texte.slice(debut + accent.length)}
        </>
      ) : (
        texte
      )}
    </h2>
  );
}
