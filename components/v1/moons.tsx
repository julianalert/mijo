// Demi-lunes, version sobre : aplat sans contour.

export function Moon({
  color,
  width = 34,
  height = 18,
}: {
  color: string;
  width?: number;
  height?: number;
}) {
  return (
    <svg viewBox="0 0 34 18" width={width} height={height} aria-hidden="true">
      <path d="M1 17a16 16 0 0 1 32 0Z" fill={color} />
    </svg>
  );
}

export function MoonPair({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 100 54" aria-hidden="true">
      <path d="M2 52a24 24 0 0 1 48 0Z" fill={color} />
      <path d="M50 52a24 24 0 0 1 48 0Z" fill={color} opacity=".8" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 18 10" aria-hidden="true">
      <path d="M0 5h16M12 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
