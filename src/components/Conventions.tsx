import { motion } from "framer-motion";
import { Reveal, StaggerGroup, staggerItem } from "@/components/Reveal";
import { Titre } from "@/components/Titre";
import { Numero } from "@/components/Numero";

// Aucun montant de barème n'est publié ici : la convention applicable dépend de la structure du client
// (doublage, production audiovisuelle, télévision…) et les minima évoluent par avenants.
const principes = [
  {
    titre: "Estimer, pas payer",
    texte:
      "D120 est conçu pour calculer le coût prévisionnel de vos rémunérations. La paie, les bulletins et les déclarations resteront dans votre outil de paie ou chez votre expert-comptable.",
  },
  {
    titre: "Selon la convention qui vous concerne",
    texte:
      "Doublage, production audiovisuelle, télévision : la convention applicable dépend de votre structure et du type de projet. D120 se paramétrera sur celle qui s'applique à vous.",
  },
  {
    titre: "Une estimation que l'on peut contrôler",
    texte:
      "Chaque estimation s'appuiera sur un barème et des règles identifiables, que vous pourrez vérifier et ajuster avant de remettre votre devis.",
  },
  {
    titre: "Des échéances qui ne se perdent pas",
    texte:
      "D120 rappellera, avant chaque séance, la DPAE à faire et le contrat à signer, préparés depuis votre planning. La déclaration elle-même reste faite par vous.",
  },
];

export function Conventions() {
  return (
    <section
      id="conventions"
      className="py-20 lg:py-28 bg-accent/20 border-y border-border/60 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal className="max-w-3xl mb-14">
          <Numero n="04" />
          <div className="mb-6 flex items-center gap-4">
            <div className="text-xs uppercase tracking-[0.2em] text-primary-strong font-bold">Conventions</div>
            <span className="rounded-full border border-primary/50 px-3 py-1 text-xs font-medium text-primary-strong">
              En préparation
            </span>
          </div>
          <Titre
            texte="Estimez vos rémunérations selon les conventions, sans faire la paie."
            accent="sans faire la paie"
          />
          <p className="mt-6 text-lg text-secondary/85 leading-relaxed font-medium">
            Les conventions collectives et accords de votre secteur fixent minima, majorations et charges.
            Pour chiffrer un projet et remettre un devis juste, il faut les appliquer : c'est ce que D120 est
            conçu pour faire.
          </p>
        </Reveal>

        <StaggerGroup className="grid md:grid-cols-2 gap-6" stagger={0.15}>
          {principes.map(({ titre, texte }) => (
            <motion.div
              key={titre}
              variants={staggerItem}
              className="rounded-2xl border border-border/60 bg-background p-8 lg:p-10 shadow-xl"
            >
              <h3 className="text-xl md:text-2xl font-medium leading-snug">{titre}</h3>
              <p className="mt-4 text-base text-secondary/85 leading-relaxed">{texte}</p>
            </motion.div>
          ))}
        </StaggerGroup>

        <Reveal className="mt-8 max-w-3xl">
          <p className="text-sm text-secondary/85 leading-relaxed">
            Estimation indicative : les barèmes conventionnels évoluent par avenants et la convention
            applicable dépend de votre situation. À valider avec votre expert-comptable ou votre conseil.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
