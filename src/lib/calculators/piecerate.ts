// Parça başı (fason) ücret hesabı. Süre dakika, tutarlar TL cinsindendir.

export interface PieceRateInput {
  /** Bir parçanın net işlem süresi (dakika). */
  minutesPerPiece: number;
  /** İşçilik ve genel giderlerin birlikte saatlik maliyeti (TL/saat). */
  hourlyCost: number;
  /** Gerçek verimlilik (%): bekleme, ayar, mola ve hata payı için. 100 = kayıpsız. */
  efficiencyPercent: number;
  /** Parça başına malzeme, sarf ve fason işlem gideri (TL). */
  materialPerPiece: number;
  /** Maliyet üzerine eklenen kâr payı (%). */
  markupPercent: number;
  /** Günlük çalışma süresi (saat). */
  shiftHours: number;
  /** Müşterinin önerdiği parça başı fiyat. 0 ise karşılaştırma yapılmaz. */
  offeredPrice: number;
}

export interface PieceRateResult {
  /** Verimlilik dahil gerçek süre (dakika). */
  effectiveMinutes: number;
  piecesPerHour: number;
  piecesPerShift: number;
  labor: number;
  unitCost: number;
  unitPrice: number;
  /** Önerilen fiyatla saatte kazanılan tutar (malzeme düşüldükten sonra). Öneri yoksa null. */
  offeredHourlyEarning: number | null;
  /** Önerilen fiyat, maliyetin altındaysa parça başına zarar (negatif). Öneri yoksa null. */
  offeredProfitPerPiece: number | null;
}

export function calculatePieceRate(input: PieceRateInput): PieceRateResult {
  const { minutesPerPiece, hourlyCost, efficiencyPercent, shiftHours } = input;
  if (!Number.isFinite(minutesPerPiece) || minutesPerPiece <= 0) {
    throw new RangeError("Parça başına süre sıfırdan büyük olmalı.");
  }
  if (!Number.isFinite(efficiencyPercent) || efficiencyPercent <= 0 || efficiencyPercent > 100) {
    throw new RangeError("Verimlilik 0 ile 100 arasında olmalı.");
  }
  if (!Number.isFinite(shiftHours) || shiftHours <= 0 || shiftHours > 24) {
    throw new RangeError("Günlük çalışma süresi 0 ile 24 saat arasında olmalı.");
  }
  const others = [hourlyCost, input.materialPerPiece, input.markupPercent, input.offeredPrice];
  if (others.some((v) => !Number.isFinite(v) || v < 0)) {
    throw new RangeError("Tutar ve oranlar negatif olamaz.");
  }

  const effectiveMinutes = minutesPerPiece / (efficiencyPercent / 100);
  const piecesPerHour = 60 / effectiveMinutes;
  const labor = (effectiveMinutes / 60) * hourlyCost;
  const unitCost = labor + input.materialPerPiece;
  const unitPrice = unitCost * (1 + input.markupPercent / 100);
  const hasOffer = input.offeredPrice > 0;

  return {
    effectiveMinutes,
    piecesPerHour,
    piecesPerShift: piecesPerHour * shiftHours,
    labor,
    unitCost,
    unitPrice,
    offeredHourlyEarning: hasOffer ? (input.offeredPrice - input.materialPerPiece) * piecesPerHour : null,
    offeredProfitPerPiece: hasOffer ? input.offeredPrice - unitCost : null,
  };
}
