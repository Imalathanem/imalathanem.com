// Mermer/granit tezgâh metrajı. Ölçüler cm, sonuç m².
// Eviye ve ocak boşluğu düşülmez: kesilen parça çoğu işte fireye gider.

export interface CountertopInput {
  length: number;
  depth: number;
  /** 0 ise süpürgelik yok. */
  backsplashHeight: number;
  /** 0 ise ön alın yok. */
  frontHeight: number;
  quantity: number;
  /** Net metrajın üzerine eklenen fire (%). */
  scrapPercent: number;
  /** Taşın m² fiyatı (TL); 0 ise tutar hesaplanmaz. */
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
  const { length, depth, quantity, ...optional } = input;
  if (![length, depth].every((v) => Number.isFinite(v) && v > 0)) {
    throw new RangeError("Boy ve derinlik sıfırdan büyük olmalı.");
  }
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new RangeError("Adet 1 veya daha büyük bir tam sayı olmalı.");
  }
  if (Object.values(optional).some((v) => !Number.isFinite(v) || v < 0)) {
    throw new RangeError("Yükseklik, fire ve fiyat negatif olamaz.");
  }

  const area = (height: number) => (length * height * quantity) / 10_000;
  const top = area(depth);
  const backsplash = area(input.backsplashHeight);
  const front = area(input.frontHeight);
  const net = top + backsplash + front;
  const gross = net * (1 + input.scrapPercent / 100);
  return { top, backsplash, front, net, gross, stoneCost: gross * input.pricePerM2 };
}
