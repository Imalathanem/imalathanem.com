// Ücretsiz araçlar kataloğu: araç dizini, ana sayfa bandı, llms.txt ve sözlük bağlantıları buradan beslenir.

export interface Tool {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
}

export const TOOLS: Tool[] = [
  {
    slug: "mermer-tezgah-metrekare-hesaplama",
    title: "Mermer Tezgâh Metrekare ve Fire Hesaplama",
    shortTitle: "Tezgâh m² hesabı",
    description:
      "Düz, L ve U tezgâhın metrekaresini süpürgelik, ön alın ve fireyle hesaplayın. Sonucu müşteriye WhatsApp'tan gönderin.",
  },
  {
    slug: "mermer-merdiven-hesaplama",
    title: "Mermer Merdiven Metrekare Hesaplama",
    shortTitle: "Merdiven m² hesabı",
    description:
      "Basamak, rıht ve sahanlık ölçülerinden mermer merdivenin net ve fireyle metrekaresini, isterseniz taş tutarını hesaplayın.",
  },
  {
    slug: "sac-profil-agirlik-hesaplama",
    title: "Sac, Boru ve Profil Ağırlık Hesaplama",
    shortTitle: "Metal ağırlık hesabı",
    description:
      "Sac, boru, kutu profil, lama ve dolu mil ağırlığını ölçü ve malzemeye göre kilogram olarak hesaplayın. Çelik, paslanmaz, alüminyum, bakır, pirinç.",
  },
  {
    slug: "teklif-maliyet-hesaplama",
    title: "Teklif ve Birim Maliyet Hesaplama",
    shortTitle: "Teklif fiyatı hesabı",
    description:
      "Malzeme, fire, işçilik, makine saati ve kâr payından birim maliyeti ve KDV dahil teklif fiyatını hesaplayın.",
  },
  {
    slug: "kdv-tevkifat-hesaplama",
    title: "KDV Tevkifatı Hesaplama",
    shortTitle: "KDV tevkifat hesabı",
    description:
      "Fason, bakım-onarım, baskı ve yapım işlerinde tevkif edilen KDV'yi, satıcının tahsil edeceği KDV'yi ve ödenecek tutarı hesaplayın.",
  },
  {
    slug: "parca-basi-ucret-hesaplama",
    title: "Parça Başı Ücret Hesaplama",
    shortTitle: "Parça başı ücret",
    description:
      "Parça başına süre, saatlik maliyet ve verimlilikten fason parça başı fiyatı hesaplayın. Müşterinin önerdiği fiyatla saatte ne kazandığınızı görün.",
  },
  {
    slug: "termin-hesaplama",
    title: "Termin ve İş Günü Hesaplama",
    shortTitle: "Termin hesabı",
    description:
      "Başlangıç tarihi ve iş günü sayısından teslim tarihini bulun. Resmî tatiller ve bayramlar atlanır, cumartesi çalışma seçeneği vardır.",
  },
];

export const toolPath = (slug: string) => `/araclar/${slug}`;

export function getTool(slug: string): Tool {
  const tool = TOOLS.find((item) => item.slug === slug);
  if (!tool) throw new Error(`Bilinmeyen araç: ${slug}`);
  return tool;
}
