const euro = new Intl.NumberFormat("fr-FR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** 3490 → "34,90 €" */
export function formatEuros(cents: number): string {
  return `${euro.format(cents / 100)} €`;
}

/** "Offerte" ou "+ livraison", comme sur la maquette. */
export function shippingLabel(freeShipping: boolean): string {
  return freeShipping ? "Offerte" : "+ livraison";
}
