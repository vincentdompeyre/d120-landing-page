import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";

// Bandeau défilant : les domaines couverts par l'ERP. Décoratif (aria-hidden).
// Il avance en continu ; quand on défile vite, il accélère et s'incline légèrement. Fixe si le mouvement est réduit.
const mots = ["Planning", "Devis", "Budgets", "Contrats", "Conventions", "Marges", "Rémunérations", "Studios", "Dépenses"];

function Ligne() {
  return (
    <>
      {mots.map((mot, i) => (
        <span key={mot} className="flex items-center gap-8 pr-8 md:gap-12 md:pr-12">
          <span
            className={`font-display text-3xl md:text-5xl font-medium ${
              i % 2 === 0 ? "text-secondary" : "text-transparent"
            }`}
            style={i % 2 === 0 ? undefined : { WebkitTextStroke: "1.5px var(--color-secondary)" }}
          >
            {mot}
          </span>
          <span className="h-3 w-3 shrink-0 rounded-full bg-primary" />
        </span>
      ))}
    </>
  );
}

export function Marquee() {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(ref, () => {
    const piste = ref.current!.querySelector<HTMLElement>(".marquee-piste")!;
    const boucle = gsap.to(piste, { xPercent: -50, ease: "none", duration: 40, repeat: -1 });
    const incline = gsap.quickTo(piste, "skewX", { duration: 0.4, ease: "power3.out" });

    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate(defilement) {
        const vitesse = defilement.getVelocity(); // pixels par seconde, signé
        const acceleration = 1 + Math.min(Math.abs(vitesse) / 250, 4);
        gsap.to(boucle, { timeScale: acceleration, duration: 0.25, overwrite: true });
        gsap.to(boucle, { timeScale: 1, duration: 1.2, delay: 0.25 });
        incline(gsap.utils.clamp(-8, 8, -vitesse / 300));
      },
    });
    ScrollTrigger.addEventListener("scrollEnd", () => incline(0));
  });

  return (
    <div ref={ref} aria-hidden className="select-none overflow-hidden border-y border-border/60 py-6">
      <div className="marquee-piste flex w-max">
        <Ligne />
        <Ligne />
      </div>
    </div>
  );
}
