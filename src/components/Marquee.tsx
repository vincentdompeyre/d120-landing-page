// Bandeau défilant : les domaines couverts par l'ERP. Décoratif (aria-hidden) ; fixe si le mouvement est réduit.
const mots = ["Planning", "Devis", "Budgets", "Conventions", "Marges", "Rémunérations", "Studios", "Dépenses"];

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
  return (
    <div aria-hidden className="select-none overflow-hidden border-y border-border/60 py-6">
      <div className="marquee flex w-max">
        <Ligne />
        <Ligne />
      </div>
    </div>
  );
}
