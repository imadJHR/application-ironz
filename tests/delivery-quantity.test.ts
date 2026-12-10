import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDeliveredQuantity } from "../src/features/documents/delivery-quantity";

test("sums delivered quantities rather than ordered quantities or line count", () => {
  const items = [
    { quantity: 20, orderedQuantity: 25, unit: "pièce" },
    { quantity: 15, orderedQuantity: 20, unit: "pièce" },
    { quantity: 10, orderedQuantity: 10, unit: "pièce" },
  ];
  assert.equal(formatDeliveredQuantity(items), "45 pièce");
});

test("keeps different units separate", () => {
  assert.equal(
    formatDeliveredQuantity([
      { quantity: 2, unit: "kg" },
      { quantity: 3, unit: "pièce" },
      { quantity: 1.5, unit: "kg" },
    ]),
    "3,5 kg / 3 pièce",
  );
});

test("preserves three decimal places without floating-point artifacts", () => {
  assert.equal(
    formatDeliveredQuantity([
      { quantity: 0.1, unit: "kg" },
      { quantity: 0.2, unit: "kg" },
      { quantity: 0.003, unit: "kg" },
    ]),
    "0,303 kg",
  );
  assert.equal(formatDeliveredQuantity([{ quantity: 100, unit: "kg" }]), "100 kg");
});

test("handles an empty document and blank unit", () => {
  assert.equal(formatDeliveredQuantity([]), "0");
  assert.equal(formatDeliveredQuantity([{ quantity: 1, unit: "" }]), "1 unité");
});
