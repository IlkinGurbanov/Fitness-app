/**
 * Rəqəmi türk formatında nöqtə ilə ayırır: 8240 -> "8.240"
 */
export function formatNumberTR(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Ondalıq rəqəmi vergül ilə formatlayır: 2.5 -> "2,5"
 */
export function formatDecimalTR(value: number): string {
  const fixed = Number.isInteger(value) ? value.toString() : value.toFixed(1);
  return fixed.replace('.', ',');
}