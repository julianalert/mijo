/** Pastille « hyp. » : un chiffre ou une allégation encore à valider. */
export function Hyp({
  title,
  children = "hyp.",
}: {
  title?: string;
  children?: React.ReactNode;
}) {
  return (
    <span className="hyp" title={title}>
      {children}
    </span>
  );
}
