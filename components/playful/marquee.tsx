import { Moon } from "./moons";

export type MarqueeItem = { label: string; color: string };

/**
 * Bandeau défilant. La piste contient deux fois la liste : l'animation la
 * décale de -50 % pour boucler sans saut.
 */
export function Marquee({
  items,
  variant = "red",
}: {
  items: MarqueeItem[];
  variant?: "red" | "yellow";
}) {
  const track = [...items, ...items];
  return (
    <div
      className={variant === "yellow" ? "marquee y" : "marquee"}
      aria-hidden="true"
    >
      <div className="track">
        {track.map((item, i) => (
          <span key={i}>
            {item.label}
            <Moon color={item.color} />
          </span>
        ))}
      </div>
    </div>
  );
}

export const PROMISES: MarqueeItem[] = [
  { label: "Mijoté 3 h", color: "#C9A15A" },
  { label: "Prêt en 10 min", color: "#F6EFE2" },
  { label: "1 palet = 1 assiette", color: "#C9A15A" },
  { label: "Zéro décision", color: "#F6EFE2" },
  { label: "≈ 3 € l’assiette", color: "#C9A15A" },
  { label: "Fini le 19 h 20 sur l’appli", color: "#F6EFE2" },
];

export const SAUCE_NAMES: MarqueeItem[] = [
  { label: "Bolognaise", color: "#A62B1F" },
  { label: "Pesto pistache", color: "#93B447" },
  { label: "Tomate rôtie", color: "#E8431F" },
  { label: "Champignons", color: "#B98E5E" },
  { label: "Poivrons rôtis", color: "#EE7A2F" },
  { label: "Parmesan", color: "#F6EFE2" },
];
