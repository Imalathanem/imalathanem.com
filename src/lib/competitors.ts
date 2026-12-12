// Rakip fiyatları. Her satır satıcının kendi fiyat sayfasından alınır; her çeyrek yeniden kontrol edilir.
// Yeni veri girerken: fiyat, sayfada görünen şekliyle yazılır; kampanya fiyatı notta belirtilir.

export const PRICES_CHECKED = "2026-12-12";

export interface CompetitorPrice {
  name: string;
  segment: string;
  /** Başlangıç paketinin aylık fiyatı (TL) ve sayfada görünen KDV durumu. */
  from: number;
  vat: "hariç" | "dahil";
  note: string;
  source: string;
}

export const COMPETITORS: CompetitorPrice[] = [
  { name: "BizimHesap", segment: "Ön muhasebe; üretim takibi temel pakette", from: 696, vat: "hariç", note: "Yıllık ödemede indirimli fiyat; aylık ödemede 1.250 TL. İndirim sınırlı süreli.", source: "https://bizimhesap.com/fiyatlar" },
  { name: "ModernMES", segment: "CNC, mermer, mobilya, sac, kalıp", from: 799, vat: "hariç", note: "Yıllık ödemede aylık karşılığı; aylık ödemede 999 TL. 5 makine, 3 kullanıcı. 14 gün deneme.", source: "https://modernmes.com/#pricing" },
  { name: "fasontakip (fason yapan)", segment: "Fason atölyeler", from: 899, vat: "hariç", note: "Fason veren firma paketleri 2.099 TL'den başlar. 7 gün deneme.", source: "https://fasontakip.com.tr/fiyatlar.html" },
  { name: "Skala", segment: "Küçük ve orta üreticiler", from: 1440, vat: "hariç", note: "Yıllık faturalanır, aylık karşılığı. Temel pakette 1 kullanıcı. 14 gün deneme.", source: "https://skalasuite.com/fiyatlar/" },
  { name: "Otibot", segment: "Mobilya mağazaları ve tedarikçileri", from: 1250, vat: "hariç", note: "Lansmana özel fiyat; liste fiyatı 2.000 TL.", source: "https://otibot.com.tr/#fiyatlandirma" },
  { name: "tekstilerp", segment: "Tekstil ve konfeksiyon", from: 1490, vat: "dahil", note: "Fiyat KDV dahil gösteriliyor. 30 gün deneme.", source: "https://tekstilerp.com/fiyatlar" },
  { name: "Pastel Bulut (KOBİ Üretim)", segment: "KOBİ üretim", from: 1500, vat: "hariç", note: "Yıllık ödemede; aylık ödemede 2.050 TL. Yıllık kampanya 31 Aralık 2026'ya kadar.", source: "https://pastelbulut.com/pastel-bulut-fiyat/" },
  { name: "Aaro (Üretim, Temel)", segment: "KOBİ ERP", from: 5250, vat: "hariç", note: "Sayfada 8.750 TL üstü çizili. 10 makine. 30 gün deneme.", source: "https://www.aaro.com.tr/uretim-takip-programi-fiyatlari/" },
  { name: "İLGERU (ERP, Ekonomik)", segment: "Fabrika ERP", from: 5000, vat: "hariç", note: "Aylık abonelik.", source: "https://ilgeru.com/fiyatlandirma" },
];
