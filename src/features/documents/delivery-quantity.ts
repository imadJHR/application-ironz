// Les quantités métier sont limitées à trois décimales. Additionner des
// millièmes entiers évite les artefacts de virgule flottante.
export function formatDeliveredQuantity(
  items: readonly { quantity: number; unit: string }[],
): string {
  const totals = new Map<string, number>();
  for (const item of items) {
    const unit = item.unit.trim() || "unité";
    const milli = Math.round(item.quantity * 1000);
    totals.set(unit, (totals.get(unit) ?? 0) + milli);
  }
  return (
    Array.from(totals, ([unit, milli]) => {
      const quantity = (milli / 1000)
        .toFixed(3)
        .replace(/\.?0+$/, "")
        .replace(".", ",");
      return quantity + " " + unit;
    }).join(" / ") || "0"
  );
}
