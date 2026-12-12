// Teklif fiyatı hesabı. Tüm tutarlar TL, adet başına değil sipariş toplamı üzerinden girilir.

export interface QuoteInput {
  quantity: number;
  materialCost: number;
  scrapPercent: number;
  laborHours: number;
  laborRate: number;
  machineHours: number;
  machineRate: number;
  otherCost: number;
  /** Maliyet üzerine eklenen kâr payı (%). */
  markupPercent: number;
  vatPercent: number;
}

export interface QuoteResult {
  material: number;
  labor: number;
  machine: number;
  other: number;
  totalCost: number;
  unitCost: number;
  profit: number;
  priceExVat: number;
  unitPriceExVat: number;
  vat: number;
  priceIncVat: number;
  /** Satış fiyatı içindeki kâr oranı (%). Kâr payı ile karıştırılmaması için ayrı verilir. */
  marginPercent: number;
}

export function calculateQuote(input: QuoteInput): QuoteResult {
  if (!Number.isFinite(input.quantity) || input.quantity <= 0) {
    throw new RangeError("Adet sıfırdan büyük olmalı.");
  }
  const { quantity, ...amounts } = input;
  if (Object.values(amounts).some((v) => !Number.isFinite(v) || v < 0)) {
    throw new RangeError("Tutar ve oranlar negatif olamaz.");
  }

  const material = input.materialCost * (1 + input.scrapPercent / 100);
  const labor = input.laborHours * input.laborRate;
  const machine = input.machineHours * input.machineRate;
  const other = input.otherCost;
  const totalCost = material + labor + machine + other;
  const profit = totalCost * (input.markupPercent / 100);
  const priceExVat = totalCost + profit;
  const vat = priceExVat * (input.vatPercent / 100);

  return {
    material,
    labor,
    machine,
    other,
    totalCost,
    unitCost: totalCost / quantity,
    profit,
    priceExVat,
    unitPriceExVat: priceExVat / quantity,
    vat,
    priceIncVat: priceExVat + vat,
    marginPercent: priceExVat > 0 ? (profit / priceExVat) * 100 : 0,
  };
}
