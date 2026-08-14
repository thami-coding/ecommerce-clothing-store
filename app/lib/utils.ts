export function shortenText(text: string, maxLength: number): string {
  if (!text || text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}

export function roundToTwo(num: number): number {
  return Number(num.toFixed(2));
}

export function formatPrice(amount: number) {
  const formatted = Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return `R${formatted}`;
}
