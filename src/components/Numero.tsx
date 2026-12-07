// Grand numéro de section en contour : décor éditorial, ignoré des lecteurs d'écran.
export function Numero({ n }: { n: string }) {
  return (
    <span
      aria-hidden
      className="mb-4 block select-none font-display text-6xl lg:text-7xl font-medium leading-none text-transparent opacity-80"
      style={{ WebkitTextStroke: "1.5px var(--color-primary)" }}
    >
      {n}
    </span>
  );
}
