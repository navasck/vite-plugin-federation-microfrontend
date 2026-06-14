export function formatCurrency(value: number) {
  return `$${(value / 100).toFixed(2)}`;
}
