import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { gsap, SplitText } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";
import logo from "@/assets/d120-logo.png";
import clientLogo from "@/assets/client-logo.png";
import vincent from "@/assets/vincent.jpg";
import { Reveal, StaggerGroup, staggerItem } from "@/components/Reveal";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { RoiCalculator } from "@/components/RoiCalculator";
import { AiConnection } from "@/components/AiConnection";
import { Security } from "@/components/Security";
import { Playhead } from "@/components/Playhead";
import { Odometer } from "@/components/Odometer";
import { PlanningBars } from "@/components/PlanningBars";
import { Waveform } from "@/components/Waveform";
import { Titre } from "@/components/Titre";
import { Numero } from "@/components/Numero";
import { Marquee } from "@/components/Marquee";
import { Conventions } from "@/components/Conventions";

const CAL_URL = "https://cal.com/vincent-dompeyre/rdv-de-decouverte";

function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border/40">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center">
          <motion.img
            src={logo}
            alt="D120 - Pilotage de studio"
            className="h-9 w-auto"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </a>
        <nav className="hidden md:flex items-center gap-4 lg:gap-10 text-sm text-secondary/85">
          <a href="#resultats" className="hover:text-primary transition-colors">Résultats</a>
          <a href="#enjeux" className="hover:text-primary transition-colors">Enjeux</a>
          <a href="#methode" className="hover:text-primary transition-colors">Méthode</a>
          <a href="#ia" className="hover:text-primary transition-colors">IA</a>
          <a href="#securite" className="hover:text-primary transition-colors">Sécurité</a>
          <a href="#qui" className="hover:text-primary transition-colors">À propos</a>
        </nav>
        <a
          href={CAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
        >
          Prendre rendez-vous
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const titreRef = useRef<HTMLHeadingElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -60]);

  // Entrée en scène (GSAP) : l'étiquette, les mots du titre un à un, puis le texte et le bouton.
  useGsap(ref, () => {
    gsap.from(".hero-eyebrow", { autoAlpha: 0, y: 16, duration: 0.6, ease: "power3.out" });
    SplitText.create(titreRef.current!, {
      type: "lines,words",
      mask: "lines",
      autoSplit: true,
      onSplit(decoupe) {
        gsap.set(titreRef.current, { autoAlpha: 1 });
        return gsap.from(decoupe.words, {
          yPercent: 115,
          duration: 0.95,
          ease: "power4.out",
          stagger: 0.06,
          delay: 0.15,
        });
      },
    });
    gsap.from(".hero-sub", { autoAlpha: 0, y: 20, duration: 0.8, delay: 0.6, ease: "power3.out" });
    gsap.from(".hero-cta", { autoAlpha: 0, y: 20, scale: 0.96, duration: 0.8, delay: 0.8, ease: "power3.out" });
  });

  return (
    <section ref={ref} id="top" className="relative lg:pt-36 lg:pb-44 overflow-hidden py-[40px]">
      <PlanningBars />
      <motion.div style={{ y }} className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="max-w-4xl xl:max-w-3xl">
          <div className="hero-eyebrow gsap-cache inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary-strong mb-8 font-bold">
            <span className="h-px w-8 bg-primary" />
            Pilotage de studio
          </div>
          <h1
            ref={titreRef}
            className="gsap-cache text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium leading-[1.05] text-secondary"
          >
            Gagnez <span className="text-primary">5&nbsp;à&nbsp;10&nbsp;% de marge brute</span> dans votre studio
            de production audiovisuelle.
          </h1>
          <p className="hero-sub gsap-cache mt-8 text-lg md:text-xl text-secondary/85 max-w-2xl leading-relaxed font-medium">
            Nous co-construisons avec vous le pilotage opérationnel et financier de votre studio : la marge de chaque projet, visible en temps réel. Résultat constaté chez Anatole Studio. Votre gain dépend de votre point de départ : pilotez-vous déjà vos marges projet par projet ?
          </p>
          <div className="hero-cta gsap-cache mt-12 flex flex-wrap items-center gap-6">
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5"
            >
              Prendre un rendez-vous
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
                <path d="M1 8h14M9 2l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Proof() {
  return (
    <section className="py-16 border-y border-border/60 bg-accent/20 overflow-hidden">
      <Reveal className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-6">
          <div className="text-xs uppercase tracking-[0.2em] text-primary-strong shrink-0 font-bold self-start md:self-auto">
            Déjà déployé
          </div>
          <p className="text-xl md:text-2xl font-display font-light text-secondary leading-snug">
            Dans un studio de doublage de{" "}
            <span className="font-medium">
              <AnimatedNumber value={50} /> personnes
            </span>{" "}
            et{" "}
            <span className="font-medium">
              <AnimatedNumber value={5} /> M€ de chiffre d'affaires
            </span>{" "}
            en région lyonnaise.
          </p>
          <img
            src={clientLogo}
            alt="Logo anatole Studio"
            className="h-28 md:h-44 w-auto shrink-0 md:ml-auto"
          />
        </div>
      </Reveal>
    </section>
  );
}

function Results() {
  return (
    <section id="resultats" className="grain py-20 lg:py-28 bg-secondary text-background overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="max-w-2xl mb-14">
          <Numero n="01" />
          <div className="text-xs uppercase tracking-[0.2em] text-primary-soft mb-6 font-bold">
            Résultats constatés
          </div>
          <Titre texte="Ce que D120 change, chiffres à l'appui." accent="chiffres à l'appui" className="text-background" />
          <p className="mt-6 text-lg text-background/75 leading-relaxed font-medium">
            Constatés chez Anatole Studio. Votre gain dépend de votre point de départ : plus votre pilotage
            des marges est aujourd'hui limité, plus il y a à gagner.
          </p>
        </Reveal>

        <StaggerGroup className="grid md:grid-cols-2 gap-6" stagger={0.15}>
          <motion.div
            variants={staggerItem}
            className="rounded-2xl border border-background/15 bg-background/5 p-8 lg:p-10"
          >
            <div className="font-display text-5xl lg:text-6xl font-medium text-primary leading-none">
              <Odometer texte={"5 à 10\u00a0%"} />
            </div>
            <p className="mt-5 text-lg md:text-xl text-background/75 leading-snug font-medium">
              de marge brute gagnés sur l'année.
            </p>
            <p className="mt-2 text-sm text-background/75">Avec un suivi de marge en temps réel, chez Anatole Studio.</p>
            <div className="mt-8" aria-hidden>
              <div className="relative h-3 overflow-hidden rounded-full bg-background/20">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-background/45"
                  initial={{ width: "0%" }}
                  whileInView={{ width: "62%" }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.div
                  className="absolute inset-y-0 rounded-full bg-primary"
                  style={{ left: "62%" }}
                  initial={{ width: "0%" }}
                  whileInView={{ width: "10%" }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 1.2, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <div className="mt-2 flex justify-between font-mono text-xs text-background/75">
                <span>marge brute actuelle</span>
                <span>+5 à +10 pts</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            variants={staggerItem}
            className="rounded-2xl border border-background/15 bg-background/5 p-8 lg:p-10"
          >
            <div className="font-display text-5xl lg:text-6xl font-medium text-primary leading-none">
              <Odometer texte="1h30" />
            </div>
            <p className="mt-5 text-lg md:text-xl text-background/75 leading-snug font-medium">
              gagnées chaque jour par chargé de production.
            </p>
            <p className="mt-2 text-sm text-background/75">Avec D120, chez Anatole Studio.</p>
          </motion.div>
        </StaggerGroup>

        <Reveal className="mt-14 lg:mt-20">
          <figure className="max-w-4xl">
            <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl font-light leading-snug text-background">
              «&nbsp;On gagne entre 5 et 10&nbsp;% de marge brute sur l'année. C'est l'effet compteur.&nbsp;»
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 text-base text-background/75">
              <span className="h-px w-10 bg-primary shrink-0" />
              <span>
                <span className="font-medium text-background">Vincent Veyrié</span>, directeur général,
                Anatole Studio
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal className="mt-10">
          <a
            href="/etude-de-cas-anatole-studio.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-base text-background/80 underline decoration-primary underline-offset-4 transition-colors hover:text-primary"
          >
            Lire l'étude de cas Anatole Studio (PDF)
          </a>
        </Reveal>
      </div>
    </section>
  );
}

const pains = [
  {
    n: "01",
    title: "Certains projets vous coûtent plus qu'ils ne rapportent. Vous ne savez pas lesquels.",
    body: "Nous calculons la marge de chaque projet en temps réel — coûts RH, rémunérations externes, coûts fixes, dépenses IA — et nous la recalculons à chaque dépense. Vous corrigez la dérive pendant le projet, pas au bilan de fin d'année : chez Anatole, le suivi de marge en temps réel a fait gagner 5 à 10 points de marge brute sur l'année.",
  },
  {
    n: "02",
    title: "Vos chargés de prod passent leurs journées à planifier, au lieu de piloter.",
    body: "Nous centralisons la vision de vos ressources : intervenants humains, studios, matériels — pour que votre équipe arbitre vite, sans aller-retour. Chez Anatole, cela représente 1h30 gagnée chaque jour par chargé de production. Vous maximisez l'occupation de vos studios, et donc votre chiffre d'affaires.",
  },
  {
    n: "03",
    title: "Vos outils fonctionnent, mais ne se parlent pas.",
    body: "Votre nouvel ERP devient la source de vérité. Nous le connectons, selon vos besoins, aux outils que vous utilisez déjà (calendrier, CRM, paie). Vous évitez la double saisie et les erreurs, et chaque chiffre du pilotage s'appuie sur la même donnée.",
  },
];

function Pains() {
  return (
    <section id="enjeux" className="lg:py-28 overflow-hidden py-[60px]">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="max-w-2xl mb-20">
          <Numero n="03" />
          <div className="text-xs uppercase tracking-[0.2em] text-primary-strong mb-6 font-bold">Les enjeux</div>
          <Titre texte="Trois angles morts qui coûtent de la marge aux studios." accent="de la marge" />
        </Reveal>

        <StaggerGroup className="space-y-px" stagger={0.15}>
          {pains.map((p) => (
            <motion.article
              key={p.n}
              variants={staggerItem}
              className="group relative grid md:grid-cols-12 gap-8 py-12 lg:py-16 border-t border-border/60 last:border-b transition-colors hover:bg-accent/15"
            >
              <div className="absolute left-0 top-0 bottom-0 w-px bg-primary origin-top scale-y-0 transition-transform duration-500 ease-out group-hover:scale-y-100" />
              <div className="md:col-span-2">
                <div className="text-sm font-display font-medium text-primary-strong tracking-wider transition-transform duration-300 ease-out group-hover:translate-x-2">
                  {p.n}
                </div>
              </div>
              <div className="md:col-span-6">
                <h3 className="text-xl md:text-2xl font-medium leading-snug">{p.title}</h3>
              </div>
              <div className="md:col-span-4">
                <p className="text-secondary/85 leading-relaxed font-normal">{p.body}</p>
              </div>
            </motion.article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

type Step = {
  n: string;
  title: string;
  body: string;
  price?: string;
  items?: string[];
  note?: string;
};

const steps: Step[] = [
  {
    n: "01",
    title: "Audit",
    price: "4 000 € HT",
    body: "Plusieurs ateliers sur site pour cartographier vos process et vos données business, repérer où vos projets perdent de la marge et du temps, dessiner l'outil qui y répond, et chiffrer le gain attendu.",
    items: [
      "Interviews de la direction et des utilisateurs principaux (admins, chargés de production, etc.)",
      "Architecture du système (diagramme ERD)",
      "Workflows principaux (diagrammes swimlanes)",
      "Design de l'expérience utilisateur via des maquettes",
      "Chiffrage du ROI attendu (gain de marge brute et temps libéré), calculé sur vos propres chiffres",
    ],
    note: "2 versions de chaque livrable, pour intégrer vos retours.",
  },
  {
    n: "02",
    title: "Co-construction",
    body: "Nous développons avec vous, par itérations courtes, uniquement les modules qui comptent pour votre marge et votre temps. Vous validez à chaque étape — pas de développement figé sur un cahier des charges qui aura changé six mois plus tard.",
  },
  {
    n: "03",
    title: "Déploiement & formation",
    body: "Mise en production progressive, formation de vos équipes, et ajustements pendant les premières semaines d'usage réel — jusqu'à ce que l'outil colle à votre façon de travailler et que les gains se lisent dans vos chiffres.",
  },
];

function Process() {
  const ref = useRef<HTMLElement>(null);

  // Au fil du défilement (GSAP) : la ligne se dessine, les points s'allument et les étapes apparaissent.
  // La séquence est terminée quand le haut des étapes atteint 40 % de l'écran, donc avant qu'on les dépasse.
  useGsap(ref, () => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ".proc-grid", start: "top 90%", end: "top 40%", scrub: 0.5 },
      });
      tl.fromTo(".proc-line", { scaleX: 0 }, { scaleX: 1, duration: 3 }, 0);
      tl.fromTo(".proc-dot", { scale: 0.35, autoAlpha: 0.4 }, { scale: 1, autoAlpha: 1, duration: 0.4, ease: "back.out(2)", stagger: 0.9 }, 0);
      tl.fromTo(".proc-step", { autoAlpha: 0.25, y: 28 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: "power2.out", stagger: 0.8 }, 0);
    });
    mm.add("(max-width: 767px)", () => {
      // Étapes empilées : chacune apparaît quand elle arrive à l'écran.
      gsap.utils.toArray<HTMLElement>(".proc-step").forEach((etape) => {
        gsap.fromTo(
          etape,
          { autoAlpha: 0.25, y: 28 },
          { autoAlpha: 1, y: 0, ease: "power2.out", scrollTrigger: { trigger: etape, start: "top 90%", end: "top 65%", scrub: 0.4 } },
        );
      });
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} id="methode" className="lg:py-28 bg-accent/10 overflow-hidden py-[60px]">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="max-w-2xl mb-20">
          <Numero n="05" />
          <div className="text-xs uppercase tracking-[0.2em] text-primary-strong mb-6 font-bold">Méthode</div>
          <Titre texte="Trois étapes pour un ERP qui rapporte de la marge." accent="de la marge" />
        </Reveal>

        <div className="relative mb-10 md:mb-14">
          <div aria-hidden className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-border -translate-y-1/2" />
          <div
            aria-hidden
            className="proc-line hidden md:block absolute top-1/2 left-0 right-0 h-px bg-primary -translate-y-1/2 origin-left"
          />
          <div className="hidden md:grid grid-cols-3 gap-10 lg:gap-12 relative">
            {steps.map((s) => (
              <div key={s.n} className="flex justify-start py-4">
                <span className="proc-dot relative block h-3 w-3 rounded-full bg-primary" />
              </div>
            ))}
          </div>
        </div>

        <div className="proc-grid grid md:grid-cols-3 gap-10 lg:gap-12">
          {steps.map((s) => (
            <div key={s.n} className="proc-step group relative">
              <div className="text-sm font-display font-medium text-primary-strong tracking-wider mb-4 transition-transform duration-300 ease-out group-hover:translate-x-1">
                {s.n}
              </div>
              <div className="flex items-center flex-wrap gap-3 mb-3">
                <h3 className="text-xl md:text-2xl font-medium leading-snug transition-colors duration-300 group-hover:text-primary">
                  {s.title}
                </h3>
                {s.price && (
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary-strong">
                    {s.price}
                  </span>
                )}
              </div>
              <p className="text-secondary/85 leading-relaxed font-normal">{s.body}</p>
              {s.items && (
                <ul className="mt-5 space-y-2.5">
                  {s.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-secondary/85 leading-relaxed">
                      <span className="mt-2 h-1 w-1 rounded-full bg-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {s.note && (
                <p className="mt-5 text-sm text-secondary/85 italic">{s.note}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="qui" className="py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-4">
            <Numero n="08" />
          <div className="text-xs uppercase tracking-[0.2em] text-primary-strong mb-6 font-bold">À propos</div>
            <Titre texte="Une méthode au service de votre marge." accent="votre marge" />
          </Reveal>
          <div className="md:col-span-8 md:pt-2">
            <StaggerGroup className="space-y-6 text-lg text-secondary/85 leading-relaxed font-normal" stagger={0.15}>
              <motion.p variants={staggerItem}>
                Ingénieur de formation, commercial pendant 6 ans, Vincent a un TDAH : il ne supporte pas l'information éparpillée. Il en a fait une méthode, <span className="text-secondary font-normal">centraliser, structurer, rendre lisible ce qui ne l'est pas.</span>
              </motion.p>
              <motion.p variants={staggerItem}>
                Il l'a appliquée à la production audiovisuelle, un secteur exigeant, en pleine mutation avec l'IA, et encore très dépendant d'Excel pour piloter des projets complexes. Chez Anatole Studio, le résultat est mesuré : <span className="text-secondary font-normal">5 à 10&nbsp;points de marge brute gagnés sur l'année avec le suivi de marge en temps réel, et 1h30 gagnée chaque jour par chargé de production avec D120.</span>
              </motion.p>
              <motion.p variants={staggerItem}>
                D120 est né de cette rencontre, entre une méthode et un métier qui en avait besoin.
              </motion.p>
              <motion.div variants={staggerItem} className="pt-8">
                <motion.img
                  src={vincent}
                  alt="Vincent Dompeyre"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="h-32 w-32 rounded-full object-cover border-4 border-primary"
                />
              </motion.div>
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="bg-primary overflow-hidden">
      <Reveal className="mx-auto max-w-6xl px-6 lg:px-10 py-16 lg:py-24 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium text-primary-foreground leading-tight">
          Parlons de votre studio.
        </h2>
        <div className="mt-12">
          <a
            href={CAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-secondary px-8 py-4 text-base font-medium text-background transition-all hover:bg-secondary/90 hover:shadow-2xl hover:-translate-y-0.5"
          >
            Prendre un rendez-vous
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 16 16" fill="none">
              <path d="M1 8h14M9 2l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-secondary/85">
        <div>
          <span className="font-display font-medium text-secondary">D120</span> — <a href="mailto:vincent@d120.fr" className="hover:text-primary transition-colors">vincent@d120.fr</a>
        </div>
        <div>© {new Date().getFullYear()} D120. Tous droits réservés.</div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Playhead />
      <Header />
      <main>
        <Hero />
        <Waveform />
        <Proof />
        <Results />
        <Marquee />
        <RoiCalculator ctaHref={CAL_URL} />
        <Pains />
        <Conventions />
        <Process />
        <AiConnection />
        <Security />
        <About />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
