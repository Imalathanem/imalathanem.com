export const plans = [
  {
    slug: "baslangic",
    name: "Başlangıç",
    amount: 299,
    who: "1–3 kişi",
    featured: false,
    items: ["1 kullanıcı", "İş emri gir", "Üretime gönder", "Sevkiyatı başlat"],
  },
  {
    slug: "atolye",
    name: "Atölye",
    amount: 999,
    who: "büyüyen atölye",
    featured: true,
    items: [
      "8 kullanıcı",
      "İş emri + üretim takibi",
      "Sevkiyatı başlat",
      "İşi tamamla",
    ],
  },
  {
    slug: "imalathane",
    name: "İmalathane",
    amount: null,
    who: "çok hatlı üretim",
    featured: false,
    items: [
      "Sınırsız kullanıcı",
      "Çoklu imalathane",
      "Gelişmiş rapor",
      "Öncelikli destek",
    ],
  },
] as const;
