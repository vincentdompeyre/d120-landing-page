import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Les polices (Unbounded, Montserrat, serif) changent la hauteur de la page en se chargeant :
// on recalcule les déclencheurs de défilement une fois qu'elles sont prêtes.
if (typeof document !== "undefined") {
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

export { gsap, ScrollTrigger, SplitText };
