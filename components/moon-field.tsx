/**
 * Grille de palets ouverts, en fond de la section finale des deux versions.
 * Les couleurs sont appliquées en boucle, cellule par cellule.
 */
export function MoonField({ colors }: { colors: string[] }) {
  const cells = [
    [60, 60], [180, 60], [300, 60], [420, 60],
    [120, 150], [240, 150], [360, 150], [480, 150],
    [60, 240], [180, 240], [300, 240], [420, 240],
  ] as const;
  return (
    <svg viewBox="0 0 560 300" aria-hidden="true">
      {cells.map(([cx, cy], i) => {
        const fill = colors[i % colors.length];
        return (
          <g key={`${cx}-${cy}`} transform={`rotate(-32 ${cx} ${cy})`}>
            <path d={`M${cx - 40} ${cy - 4}a36 36 0 0 1 72 0Z`} fill={fill} />
            <path d={`M${cx + 44} ${cy + 8}a36 36 0 0 1-72 0Z`} fill={fill} />
          </g>
        );
      })}
    </svg>
  );
}
