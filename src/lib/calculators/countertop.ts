// Mermer/granit tezgâh metrajı. Ölçüler cm, sonuç m².
// Eviye ve ocak boşluğu düşülmez: kesilen parça çoğu işte fireye gider.

export type CountertopShape = "duz" | "l" | "u";

export interface CountertopInput {
  shape: CountertopShape;
  /** Ana duvar boyu. L ve U'da köşeler dahil dış ölçü. */
  length: number;
  /** L ve U'da yan kolların duvar boyu, köşe dahil dış ölçü. Düz tezgâhta kullanılmaz. */
  arm1: number;
  /** Yalnızca U'da kullanılır. */
  arm2: number;
  depth: number;
  backsplashHeight: number;
  frontHeight: number;
  quantity: number;
  /** Net metraja eklenen pay (%). Sözlükteki fire oranı ise kullanılan taşa göredir. */
  scrapPercent: number;
  /** Taşın m² fiyatı (TL). 0 ise tutar hesaplanmaz. */
  pricePerM2: number;
}

export interface CountertopResult {
  top: number;
  backsplash: number;
  front: number;
  net: number;
  gross: number;
  stoneCost: number;
}

export function calculateCountertop(input: CountertopInput): CountertopResult {
  const { shape, length, depth, quantity, backsplashHeight, frontHeight, scrapPercent, pricePerM2 } = input;
  if (![length, depth].every((v) => Number.isFinite(v) && v > 0)) {
    throw new RangeError("Boy ve derinlik sıfırdan büyük olmalı.");
  }
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new RangeError("Adet 1 veya daha büyük bir tam sayı olmalı.");
  }
  if ([backsplashHeight, frontHeight, scrapPercent, pricePerM2].some((v) => !Number.isFinite(v) || v < 0)) {
    throw new RangeError("Yükseklik, fire ve fiyat negatif olamaz.");
  }

  const arms = shape === "duz" ? [] : shape === "l" ? [input.arm1] : [input.arm1, input.arm2];
  const corners = arms.length;
  if (!arms.every((arm) => Number.isFinite(arm) && arm > depth)) {
    throw new RangeError("Yan kolun boyu tezgâh derinliğinden büyük olmalı.");
  }
  if (corners > 0 && length <= corners * depth) {
    throw new RangeError(
      shape === "u"
        ? "Ana duvar boyu, iki kolun derinliğinden uzun olmalı."
        : "Ana duvar boyu tezgâh derinliğinden büyük olmalı.",
    );
  }

  // Dış ölçüler köşeyi iki kez içerir: yüzeyde bir, iç kenarda iki derinlik düşülür.
  const wall = arms.reduce((sum, arm) => sum + arm, length);
  const area = (run: number, height: number) => (run * height * quantity) / 10_000;
  const top = area(wall - corners * depth, depth);
  const backsplash = area(wall, backsplashHeight);
  const front = area(wall - 2 * corners * depth, frontHeight);
  const net = top + backsplash + front;
  const gross = net * (1 + scrapPercent / 100);
  return { top, backsplash, front, net, gross, stoneCost: gross * pricePerM2 };
}
