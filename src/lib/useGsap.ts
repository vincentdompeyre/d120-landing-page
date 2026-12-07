import { useLayoutEffect, type RefObject } from "react";
import { gsap } from "@/lib/gsap";

// Exécute `animer` dans un contexte GSAP lié à `portee` : les sélecteurs y sont limités à ce bloc,
// et tout est nettoyé au démontage. Avec « mouvement réduit », rien n'est animé et le contenu
// masqué en attendant l'animation (classe `gsap-cache`) est simplement affiché.
export function useGsap(portee: RefObject<HTMLElement | null>, animer: () => void | (() => void)) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(portee.current ?? undefined);
    mm.add("(prefers-reduced-motion: no-preference)", () => animer());
    mm.add("(prefers-reduced-motion: reduce)", () => {
      const cache = portee.current?.matches(".gsap-cache")
        ? [portee.current, ...(portee.current?.querySelectorAll(".gsap-cache") ?? [])]
        : [...(portee.current?.querySelectorAll(".gsap-cache") ?? [])];
      gsap.set(cache, { autoAlpha: 1 });
    });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
