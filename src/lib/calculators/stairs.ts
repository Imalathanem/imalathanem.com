// Mermer merdiven kaplama metrajı. Ölçüler cm, sonuç m².

export interface StairsInput {
  treadCount: number;
  riserCount: number;
  width: number;
  treadDepth: number;
  riserHeight: number;
  /** Sahanlık yoksa ikisi de 0. */
  landingLength: number;
  landingWidth: number;
  /** Net metraja eklenen pay (%). */
  scrapPercent: number;
  /** Taşın m² fiyatı (TL). 0 ise tutar hesaplanmaz. */
  pricePerM2: number;
}

export interface StairsResult {
  treads: number;
  risers: number;
  landing: number;
  net: number;
  gross: number;
  stoneCost: number;
}

export function calculateStairs(input: StairsInput): StairsResult {
  const { treadCount, riserCount, width, treadDepth, riserHeight, landingLength, landingWidth, scrapPercent, pricePerM2 } = input;
  if (!Number.isInteger(treadCount) || treadCount < 1) {
    throw new RangeError("Basamak adedi 1 veya daha büyük bir tam sayı olmalı.");
  }
  if (!Number.isInteger(riserCount) || riserCount < 0) {
    throw new RangeError("Rıht adedi 0 veya daha büyük bir tam sayı olmalı.");
  }
  if (![width, treadDepth].every((v) => Number.isFinite(v) && v > 0)) {
    throw new RangeError("Genişlik ve basamak derinliği sıfırdan büyük olmalı.");
  }
  if ([riserHeight, landingLength, landingWidth, scrapPercent, pricePerM2].some((v) => !Number.isFinite(v) || v < 0)) {
    throw new RangeError("Yükseklik, sahanlık, fire ve fiyat negatif olamaz.");
  }
  if (riserCount > 0 && riserHeight === 0) {
    throw new RangeError("Rıht yüksekliğini girin veya rıht adedini 0 yapın.");
  }
  if (landingLength > 0 !== landingWidth > 0) {
    throw new RangeError("Sahanlığın hem boyunu hem enini girin.");
  }

  const treads = (treadCount * width * treadDepth) / 10_000;
  const risers = (riserCount * width * riserHeight) / 10_000;
  const landing = (landingLength * landingWidth) / 10_000;
  const net = treads + risers + landing;
  const gross = net * (1 + scrapPercent / 100);
  return { treads, risers, landing, net, gross, stoneCost: gross * pricePerM2 };
}
