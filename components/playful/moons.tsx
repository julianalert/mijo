// Demi-lunes, le motif de la marque (version playful : contour encre).

const INK = "#2A211B";

export function Moon({
  color,
  width = 38,
  height = 20,
  stroke = INK,
  strokeWidth = 2,
}: {
  color: string;
  width?: number;
  height?: number;
  stroke?: string;
  strokeWidth?: number;
}) {
  return (
    <svg viewBox="0 0 38 20" width={width} height={height} aria-hidden="true">
      <path
        d="M2 19a17 17 0 0 1 34 0Z"
        fill={color}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
}

/** Deux palets côte à côte, inclinés (cartes sauces). */
export function MoonPair({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true">
      <g transform="rotate(-14 60 40)">
        <path d="M4 50a28 28 0 0 1 56 0Z" fill={color} stroke={INK} strokeWidth="3" />
        <path d="M62 50a28 28 0 0 1 56 0Z" fill={color} stroke={INK} strokeWidth="3" />
      </g>
    </svg>
  );
}
