// KDV tevkifatı hesabı. Oranlar KDV Genel Uygulama Tebliği kısmi tevkifat listesinden,
// atölyelerin en sık karşılaştığı işlemler seçildi. Son kontrol: Aralık 2026.

export const WITHHOLDING_CHECKED = "Aralık 2026";

/** KDV dahil bu tutarı aşmayan kısmi tevkifatlı işlemlerde tevkifat uygulanmaz. */
export const WITHHOLDING_LIMIT_TL = 12_000;

export const WITHHOLDING_TYPES = [
  { id: "fason-tekstil", label: "Fason tekstil ve konfeksiyon işleri", tenths: 7 },
  { id: "bakim-onarim", label: "Makine, teçhizat ve taşıt tadil, bakım ve onarımı", tenths: 7 },
  { id: "baski-basim", label: "Her türlü baskı ve basım hizmeti", tenths: 7 },
  { id: "yapim", label: "Yapım işleri ve birlikte verilen mühendislik hizmetleri", tenths: 4 },
  { id: "etut-proje", label: "Etüt, plan-proje, danışmanlık ve denetim", tenths: 9 },
  { id: "isgucu", label: "İşgücü temin hizmetleri", tenths: 9 },
  { id: "yemek", label: "Yemek servis hizmeti", tenths: 5 },
] as const;

export interface WithholdingInput {
  /** Girilen tutar. `includesVat` doğruysa KDV dahil kabul edilir. */
  amount: number;
  includesVat: boolean;
  vatPercent: number;
  /** Tevkifat oranının payı: 7 → 7/10. */
  tenths: number;
}

export interface WithholdingResult {
  base: number;
  vat: number;
  withheld: number;
  /** Satıcının faturada tahsil edip beyan ettiği KDV. */
  sellerVat: number;
  /** Alıcının satıcıya ödeyeceği tutar. */
  payable: number;
  totalIncVat: number;
  /** KDV dahil tutar sınırın altındaysa tevkifat uygulanmaz. */
  belowLimit: boolean;
}

export function calculateWithholding(input: WithholdingInput): WithholdingResult {
  if (!Number.isFinite(input.amount) || input.amount <= 0) {
    throw new RangeError("Tutar sıfırdan büyük olmalı.");
  }
  if (!Number.isFinite(input.vatPercent) || input.vatPercent < 0) {
    throw new RangeError("KDV oranı negatif olamaz.");
  }
  if (!Number.isInteger(input.tenths) || input.tenths < 1 || input.tenths > 10) {
    throw new RangeError("Tevkifat oranı 1/10 ile 10/10 arasında olmalı.");
  }

  const rate = input.vatPercent / 100;
  const base = input.includesVat ? input.amount / (1 + rate) : input.amount;
  const vat = base * rate;
  const totalIncVat = base + vat;
  const belowLimit = totalIncVat <= WITHHOLDING_LIMIT_TL;
  const withheld = belowLimit ? 0 : (vat * input.tenths) / 10;
  const sellerVat = vat - withheld;

  return {
    base,
    vat,
    withheld,
    sellerVat,
    payable: base + sellerVat,
    totalIncVat,
    belowLimit,
  };
}
