const formatters = new Map<number, Intl.NumberFormat>();

/** Türkçe sayı biçimi: 12.345,67 */
export function formatNumber(value: number, digits = 2): string {
  let formatter = formatters.get(digits);
  if (!formatter) {
    formatter = new Intl.NumberFormat("tr-TR", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    formatters.set(digits, formatter);
  }
  return formatter.format(value);
}

export const formatTL = (value: number) => `${formatNumber(value)} TL`;

/** Form alanını sayıya çevirir; boş alan 0 olur, geçersiz giriş NaN kalır. */
export function readNumber(form: HTMLFormElement, name: string): number {
  const field = form.elements.namedItem(name);
  if (!(field instanceof HTMLInputElement) || field.value.trim() === "") return 0;
  return Number(field.value.replace(",", "."));
}

/** Sonuç alanlarını `data-out` adına göre doldurur. */
export function writeOutputs(root: ParentNode, values: Record<string, string>): void {
  for (const [key, text] of Object.entries(values)) {
    const el = root.querySelector(`[data-out="${key}"]`);
    if (el) el.textContent = text;
  }
}
