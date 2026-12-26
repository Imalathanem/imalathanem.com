// İndirilebilir şablon kataloğu. Hem şablon sayfaları hem de `scripts/sablonlar.ts`
// üreticisi bu yapıyı okur; Excel, PDF ve sayfadaki önizleme aynı kaynaktan çıkar.

export interface TemplateColumn {
  label: string;
  /** Excel sütun genişliği (karakter). PDF'te oransal genişlik olarak kullanılır. */
  width: number;
  /** Bu sütunda seçilebilecek değerler (Excel açılır listesi). */
  options?: string[];
  kind?: "date" | "number" | "money";
}

export interface Template {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  /** form: tek iş için başlık alanları + kalem tablosu; list: çok satırlı takip listesi. */
  layout: "form" | "list";
  /** Formun üst kısmındaki tek değerli alanlar. */
  fields: string[];
  columns: TemplateColumn[];
  /** Boş satır sayısı (PDF ve Excel). */
  rows: number;
  /** Sayfadaki önizlemede gösterilen örnek satırlar. */
  example: string[][];
  /** Formun altındaki imza / onay kutuları. */
  signatures?: string[];
  /** Teklif formu gibi toplam satırı olan şablonlar. */
  totals?: { vatPercent: number };
  /** Sayfadaki "nasıl doldurulur" adımları. */
  steps: string[];
  /** Sayfadaki rehber metni: her paragraf ayrı bir dize. */
  guide: { heading: string; paragraphs: string[] };
  faqs: FaqItem[];
  /** Sözlük terimi ve araç bağlantıları (id / slug). */
  terms: string[];
  tools: string[];
}

import type { FaqItem } from "./faq";

const STATUS = ["Bekliyor", "Üretimde", "Sevke hazır", "Sevk edildi", "Tamamlandı"];

export const TEMPLATES: Template[] = [
  {
    slug: "mermer-olcu-formu",
    title: "Mermer Ölçü Formu (Excel ve PDF)",
    shortTitle: "Mermer ölçü formu",
    description:
      "Mermer ve granit atölyeleri için ücretsiz ölçü formu. Tezgâh, süpürgelik, eviye, ocak ve taşıma bilgisini tek kâğıtta toplayın, eksik ölçüyle kesime girmeyin.",
    layout: "form",
    fields: [
      "Müşteri ve telefon",
      "Adres, kat ve asansör",
      "Ölçü tarihi ve ölçen",
      "Taş, kalınlık ve yüzey",
      "Eviye marka, model ve montaj",
      "Ocak marka ve model",
      "Kenar biçimi",
      "Ek yeri ve damar yönü",
      "Teslim tarihi",
    ],
    columns: [
      { label: "No", width: 6 },
      { label: "Parça", width: 26 },
      { label: "Boy (cm)", width: 12, kind: "number" },
      { label: "En (cm)", width: 12, kind: "number" },
      { label: "Adet", width: 8, kind: "number" },
      { label: "m²", width: 10, kind: "number" },
      { label: "Not", width: 34 },
    ],
    rows: 12,
    example: [
      ["1", "Mutfak tezgâhı", "320", "60", "1", "1,92", "Eviye alttan, boşluk eviye gelince kesilecek"],
      ["2", "Süpürgelik", "320", "10", "1", "0,32", "Sağda bir priz var"],
      ["3", "Ön alın", "320", "4", "1", "0,13", "Pahlı kenar"],
    ],
    signatures: ["Ölçen", "Müşteri onayı"],
    steps: [
      "Müşteri, adres ve asansör bilgisini doldurun. Parçanın eve nasıl gireceğini ölçü günü öğrenin.",
      "Eviye ve ocağın marka ile modelini yazın. Ürün henüz alınmadıysa alana \"bekleniyor\" yazın.",
      "Her parçaya numara verip boyunu ve enini santimetre olarak yazın. Süpürgelik ve ön alın ayrı satır olsun.",
      "Metrekareyi boy × en × adet ÷ 10.000 ile bulun. Bu net metrekaredir, fireyi teklifte ekleyin.",
      "Krokiyi formun arkasına çizin. Ek yerini ve damar yönünü gösterip müşteriye imzalatın.",
    ],
    guide: {
      heading: "Mermer ölçü formunda neler olmalı?",
      paragraphs: [
        "Ölçü formu, müşterinin evinde konuşulanı atölyeye eksiksiz taşır. Ölçüyü alan ile taşı kesen aynı kişi değilse yazılmayan her ayrıntı telefonla sorulur ya da tahmin edilir.",
        "En çok unutulanlar dar parçalar ve eviyedir. Süpürgelik ile ön alın ayrı satırda durursa teklifte de unutulmaz. Eviyenin modeli ve montaj biçimi yazılmadan boşluk kesilmemelidir.",
        "Merdivende her basamağı ayrı satıra yazın ve numarasını taşın arkasına da işaretleyin. Satır yetmezse Excel dosyasında çoğaltabilirsiniz.",
      ],
    },
    faqs: [
      {
        question: "Bu form merdiven için de kullanılır mı?",
        answer:
          "Evet. Her basamağı ve rıhtı ayrı satıra yazın, eviye ve ocak alanlarını boş bırakın. Dönen basamaklarda ölçünün yanında şablon da çıkarın.",
      },
      {
        question: "Formdaki metrekareye fire dahil mi?",
        answer:
          "Hayır. Formdaki metrekare nettir. Fireyi teklif hazırlarken ekleyin; tezgâh hesaplayıcısı bunu sizin yerinize yapar.",
      },
      {
        question: "Müşterinin imzası şart mı?",
        answer:
          "Zorunlu bir belge değildir. Yine de ek yeri, damar yönü ve eviye modeli gibi kararların yazılı onayı, sonradan çıkacak anlaşmazlığı azaltır.",
      },
    ],
    terms: ["plaka", "on-alin", "supurgelik"],
    tools: ["mermer-tezgah-metrekare-hesaplama", "mermer-merdiven-hesaplama"],
  },
  {
    slug: "is-emri-formu",
    title: "İş Emri Formu (Excel ve PDF)",
    shortTitle: "İş emri formu",
    description:
      "Atölyeler için ücretsiz iş emri formu. Müşteri, termin, malzeme ve adet bilgisini tek sayfada toplayın; Excel'de doldurun ya da PDF'i yazdırıp tezgâha asın.",
    layout: "form",
    fields: ["İş emri no", "Düzenleme tarihi", "Müşteri", "Sipariş no", "Termin", "Sorumlu"],
    columns: [
      { label: "Sıra", width: 6 },
      { label: "Ürün / parça", width: 28 },
      { label: "Ölçü / açıklama", width: 28 },
      { label: "Malzeme", width: 18 },
      { label: "Adet", width: 8, kind: "number" },
      { label: "Birim", width: 8 },
      { label: "Not", width: 22 },
    ],
    rows: 12,
    example: [
      ["1", "Raf ayağı", "40×40×2 kutu, 1800 mm", "St37 kutu profil", "24", "adet", "Uçlar kapaklı"],
      ["2", "Raf tablası", "1000×400×1,5 sac, büküm", "DKP sac", "30", "adet", "Elektrostatik boya"],
    ],
    signatures: ["Hazırlayan", "Üretim sorumlusu", "Kalite kontrol"],
    steps: [
      "İş emri numarasını sırayla verin (İE-0142 gibi). Aynı numara iki işte kullanılmasın.",
      "Müşteri, sipariş numarası ve terimi doldurun. Termin, işin müşteriye teslim edileceği tarihtir; üretimin biteceği tarih değil.",
      "Her ürün için ölçüyü, malzemeyi ve adedi ayrı satıra yazın. Ölçüsü farklı iki parça aynı satırda olmasın.",
      "Sorumluyu yazın. İş emri tezgâha çıktığında kimin elinde olduğu belli olsun.",
      "Üretim bitince kalite kontrol kutusunu imzalatın, formu sevkiyat kaydıyla birlikte saklayın.",
    ],
    guide: {
      heading: "İyi bir iş emri formunda neler olmalı?",
      paragraphs: [
        "İş emri, siparişin atölyede nasıl yapılacağını anlatan iç belgedir. Müşteriye gitmez; ustanın, kesimcinin ve boyacının \"ne yapacağım?\" sorusunu cevaplar. Bu yüzden kısa, net ve tezgâhta okunabilir olmalıdır.",
        "Formdaki alanlar küçük atölyelerin pratikte en çok ihtiyaç duyduğu bilgilerle sınırlıdır. Fason iş yapıyorsanız malzemenin kimden geldiğini Not sütununa yazın; reçete ya da boya kodu gibi ayrıntıları da buraya ekleyebilirsiniz.",
        "Kâğıt form işe başlamak için yeterlidir. İş sayısı arttıkça \"şu iş nerede?\" sorusunun cevabını formları tek tek karıştırarak bulmak zorlaşır. O noktada iş emirlerini tek ekranda durumlarıyla görmek gerekir.",
      ],
    },
    faqs: [
      {
        question: "İş emri formu yasal bir zorunluluk mu?",
        answer:
          "Hayır. İş emri, atölyenin kendi iç düzeni için kullandığı bir belgedir. Fatura ve irsaliye gibi resmî bir biçimi yoktur. Bu form, çoğu atölyenin ihtiyaç duyduğu alanları içeren bir başlangıç örneğidir; kendi işinize göre sütun ekleyebilirsiniz.",
      },
      {
        question: "Excel dosyasını kendi işime göre değiştirebilir miyim?",
        answer:
          "Evet. Dosya düzenlemeye açıktır. Sütun ekleyebilir, genişliklerini değiştirebilir, logonuzu ekleyebilirsiniz. Yazdırma ayarı A4 dikeydir.",
      },
      {
        question: "Müşteriye de iş emri verilir mi?",
        answer:
          "Genellikle verilmez. Müşteri teklif ve sipariş onayı görür, iş emri ise üretim ekibine gider. Müşteriye göndermek isterseniz iç notları ve maliyeti silmeyi unutmayın.",
      },
    ],
    terms: ["is-emri", "termin", "recete"],
    tools: ["sac-profil-agirlik-hesaplama"],
  },
  {
    slug: "uretim-takip-cizelgesi",
    title: "Üretim Takip Çizelgesi (Excel ve PDF)",
    shortTitle: "Üretim takip çizelgesi",
    description:
      "Açık işleri, terminleri ve durumları tek listede izleyin. Excel sürümünde durum açılır listesi var ve termini geçen işler kendiliğinden kırmızıya döner.",
    layout: "list",
    fields: [],
    columns: [
      { label: "İş emri no", width: 12 },
      { label: "Müşteri", width: 20 },
      { label: "Ürün", width: 24 },
      { label: "Adet", width: 8, kind: "number" },
      { label: "Başlangıç", width: 12, kind: "date" },
      { label: "Termin", width: 12, kind: "date" },
      { label: "İstasyon / usta", width: 16 },
      { label: "Durum", width: 14, options: STATUS },
      { label: "Bitiş", width: 12, kind: "date" },
      { label: "Not", width: 24 },
    ],
    rows: 40,
    example: [
      ["İE-0142", "Yıldız Mobilya", "Mutfak dolabı kapağı", "36", "02.12.2026", "12.12.2026", "Boyahane", "Üretimde", "", ""],
      ["İE-0143", "Ak Metal", "Kutu profil raf", "24", "03.12.2026", "09.12.2026", "Kaynak", "Sevke hazır", "", "Boya bekliyor"],
    ],
    steps: [
      "Her yeni iş için bir satır açın ve iş emri numarasını yazın.",
      "Başlangıç ve termin tarihlerini gg.aa.yyyy biçiminde girin. Termin sütunu tarih olarak biçimlendirilmiştir.",
      "Durum sütunundaki açılır listeden işin aşamasını seçin. Her aşama değişiminde güncelleyin.",
      "Termini geçmiş ve henüz Tamamlandı olmayan satırlar otomatik olarak kırmızımsı renge döner.",
      "Filtre düğmeleriyle yalnızca bir müşterinin ya da bir istasyonun işlerini görün. Tamamlanan satırları ay sonunda ayrı bir sayfaya taşıyın.",
    ],
    guide: {
      heading: "Çizelgeyi nasıl işler hâle getirirsiniz?",
      paragraphs: [
        "Takip çizelgesinin işe yaraması için her gün güncellenmesi gerekir. Bunun için tek bir kişiyi sorumlu yapın; sabah ya da akşam beş dakikada tüm durumları gözden geçirsin.",
        "Çizelge 40 satırlıktır ve her satıra bir iş yazılır. Aynı işin birden çok aşamada dolaşması gerekiyorsa her aşamayı ayrı satır yapmayın; Durum ve İstasyon sütununu güncelleyin.",
        "Excel dosyası tek kişi kullandığında rahattır. İki kişi aynı dosyayı aynı anda düzenlediğinde veya ustalar işi telefondan güncellemek istediğinde sürüm karışıklığı başlar. O aşamada ortak bir panele geçmek mantıklıdır.",
      ],
    },
    faqs: [
      {
        question: "Gecikmiş işleri kırmızıya boyayan kural nasıl çalışır?",
        answer:
          "Termin sütunu bugünün tarihinden önceyse ve Durum sütunu Tamamlandı değilse satır renklenir. Kural dosya her açıldığında bugünün tarihine göre yeniden hesaplanır.",
      },
      {
        question: "Telefondan kullanılabilir mi?",
        answer:
          "Excel mobil uygulamasında açılır, ancak 10 sütunlu bir tablo küçük ekranda zor okunur. Telefondan güncelleme sık yapılacaksa panel ya da mobil uygulama daha rahat olur.",
      },
      {
        question: "Kaç iş satırı yeter?",
        answer:
          "Dosyada 40 satır hazırdır. Daha fazlası gerekirse son satırı kopyalayıp aşağı yapıştırın; liste ve renk kuralı kopyalanır.",
      },
    ],
    terms: ["uretim-takibi", "termin", "kapasite-planlama"],
    tools: [],
  },
  {
    slug: "teklif-formu",
    title: "Teklif Formu Örneği (Excel ve PDF)",
    shortTitle: "Teklif formu",
    description:
      "Kalemleri, birim fiyatları ve KDV'yi otomatik toplayan ücretsiz teklif formu. Geçerlilik süresi, teslim süresi ve ödeme koşulu alanları hazır.",
    layout: "form",
    fields: ["Teklif no", "Tarih", "Müşteri", "Yetkili", "Geçerlilik", "Teslim süresi"],
    columns: [
      { label: "Sıra", width: 6 },
      { label: "Açıklama", width: 40 },
      { label: "Adet", width: 9, kind: "number" },
      { label: "Birim", width: 9 },
      { label: "Birim fiyat (TL)", width: 16, kind: "money" },
      { label: "Tutar (TL)", width: 16, kind: "money" },
    ],
    rows: 10,
    example: [
      ["1", "Kutu profil raf, 5 katlı, elektrostatik boyalı", "24", "adet", "2.850,00", "68.400,00"],
      ["2", "Montaj ve nakliye", "1", "iş", "4.500,00", "4.500,00"],
    ],
    signatures: ["Ödeme koşulları", "Teklifi veren", "Onaylayan (müşteri)"],
    totals: { vatPercent: 20 },
    steps: [
      "Teklif numarasını, tarihi ve müşteri bilgisini yazın. Geçerlilik süresini mutlaka belirtin; hammadde fiyatı değişirse teklif de eskir.",
      "Kalemleri ayrı satırlara girin: malzeme ve işçilik tek satırda olabilir, ama montaj ve nakliye ayrı görünsün.",
      "Adet ve birim fiyatı girin. Excel tutarı, ara toplamı, KDV'yi ve genel toplamı kendisi hesaplar.",
      "Teslim süresini ve ödeme koşulunu yazın. Avans oranı ve vade belirsiz kalırsa sonradan tartışma çıkar.",
      "Müşteri onayladığında imzalı nüshayı iş emrine bağlayın.",
    ],
    guide: {
      heading: "Teklifte fiyattan önce ne yazılmalı?",
      paragraphs: [
        "İyi bir teklif fiyatı kadar kapsamı da yazar: ne yapılacak, ne yapılmayacak, ne zaman teslim edilecek. Müşteri sonradan \"bu fiyata montaj da dahildi\" dediğinde elinizdeki belge kapsamı gösterir.",
        "Birim fiyatı belirlemeden önce maliyetinizi bilin. Malzeme, fire, işçilik ve makine saatini bir araya getirmek için teklif ve birim maliyet hesaplayıcısını kullanabilirsiniz; çıkan fiyatı bu forma yazarsınız.",
        "Form KDV'yi yüzde 20 olarak hesaplar. Fason işlerde tevkifat uygulanıyorsa faturadaki rakamlar değişir; ayrıntı için tevkifat hesaplayıcısına bakın. KDV oranı Excel'deki hücreden değiştirilebilir.",
      ],
    },
    faqs: [
      {
        question: "Teklif formu resmî bir belge mi?",
        answer:
          "Hayır. Teklif, satıcının fiyat önerisidir ve tek başına vergi belgesi sayılmaz. Müşteri onayladıktan sonra siparişe ve fatura ile irsaliyeye dönüşür. Bağlayıcılığı konusunda tereddüdünüz varsa mali müşavirinize ya da avukatınıza danışın.",
      },
      {
        question: "KDV oranını değiştirebilir miyim?",
        answer:
          "Evet. Excel dosyasında KDV oranı ayrı bir hücrededir; değiştirdiğinizde toplamlar yeniden hesaplanır. PDF sürümü yazdırmak için boş formdur ve oranı elle yazarsınız.",
      },
      {
        question: "Teklifin geçerlilik süresi ne kadar olmalı?",
        answer:
          "Bunun sabit bir kuralı yoktur. Hammadde fiyatı hızlı değişen işlerde 7-15 gün, sabit fiyatlı işlerde 30 gün yaygındır. Önemli olan sürenin teklifte yazılı olmasıdır.",
      },
    ],
    terms: ["birim-maliyet", "kar-marji", "fire-orani"],
    tools: ["teklif-maliyet-hesaplama", "kdv-tevkifat-hesaplama"],
  },
  {
    slug: "sevkiyat-takip-listesi",
    title: "Sevkiyat Takip Listesi (Excel ve PDF)",
    shortTitle: "Sevkiyat takip listesi",
    description:
      "Hangi iş, hangi irsaliyeyle, kime teslim edildi? Sevkiyatları ve fatura durumunu tek listede tutun. Excel sürümünde fatura durumu açılır listesi var.",
    layout: "list",
    fields: [],
    columns: [
      { label: "Sevk tarihi", width: 12, kind: "date" },
      { label: "İş emri no", width: 12 },
      { label: "Müşteri", width: 20 },
      { label: "Ürün", width: 24 },
      { label: "Adet", width: 8, kind: "number" },
      { label: "İrsaliye no", width: 14 },
      { label: "Araç / kargo", width: 16 },
      { label: "Teslim alan", width: 16 },
      { label: "Fatura", width: 13, options: ["Kesilmedi", "Kesildi", "Ödendi"] },
      { label: "Not", width: 22 },
    ],
    rows: 40,
    example: [
      ["05.12.2026", "İE-0139", "Ak Metal", "Kutu profil raf", "24", "A-2026-0412", "34 ABC 12", "M. Kaya", "Kesildi", ""],
      ["08.12.2026", "İE-0141", "Yıldız Mobilya", "Dolap gövdesi", "12", "A-2026-0418", "Kargo", "", "Kesilmedi", "Eksik 2 adet"],
    ],
    steps: [
      "Araç yüklenmeden önce sevk tarihini, iş emri numarasını ve irsaliye numarasını yazın.",
      "Teslim alanı, mümkünse isim olarak yazın. Teslimde itiraz olursa kime verdiğiniz belli olsun.",
      "Fatura sütununu Kesilmedi, Kesildi ve Ödendi arasında güncelleyin. Hafta sonunda Kesilmedi kalanlara bakın.",
      "Eksik ya da hasarlı teslimatı Not sütununa yazın ve ilgili iş emrine geri dönün.",
      "Ay sonunda Kesildi ama Ödendi olmayan satırları filtreleyip tahsilat listesi çıkarın.",
    ],
    guide: {
      heading: "Sevkiyat kaydı neden ayrı tutulur?",
      paragraphs: [
        "Üretim bitti diye iş bitmiş sayılmaz. Mal müşteriye ulaşana, fatura kesilene ve para tahsil edilene kadar iş açıktır. Küçük atölyelerde en çok kaybedilen para, sevk edilip faturalanmayan ya da faturalanıp takip edilmeyen işlerdedir.",
        "Liste, irsaliye numarasını iş emriyle eşleştirir. İrsaliye ve fatura düzenlemenin yasal ayrıntıları işletme türünüze göre değişir; e-İrsaliye ve e-Fatura kullanıp kullanmadığınızı mali müşavirinizle netleştirin.",
        "Fason iş yapıyorsanız müşterinin getirdiği malzeme ve geri gönderdiğiniz ürün de burada yer almalıdır. Malzeme girişini ve çıkışını aynı iş emri numarasıyla izleyin.",
      ],
    },
    faqs: [
      {
        question: "İrsaliye yerine bu liste yeterli mi?",
        answer:
          "Hayır. Bu liste, sizin iç takip kaydınızdır. Mal sevk edilirken yasal olarak gereken irsaliye ya da e-irsaliye ayrıca düzenlenmelidir. Liste yalnızca irsaliye numarasını iş emriyle bağlamanızı sağlar.",
      },
      {
        question: "Fatura durumunu neden listede tutuyoruz?",
        answer:
          "Çünkü sevk edilmiş ama faturalanmamış iş, atölyenin göremediği alacaktır. Kesilmedi durumundaki satırları haftalık gözden geçirmek bu kaybı önler.",
      },
      {
        question: "Kargo takip numarasını nereye yazarım?",
        answer:
          "Araç / kargo sütununa plaka ya da takip numarasını yazabilirsiniz. Sütun genişliğini ihtiyacınıza göre artırın.",
      },
    ],
    terms: ["sevk-irsaliyesi", "fason-uretim", "is-emri"],
    tools: [],
  },
];

export const templatePath = (slug: string) => `/sablonlar/${slug}`;

/** Üretilen dosyaların sitedeki yolu. Uzantıya göre dosya: `.xlsx`, `.pdf`. */
export const templateFile = (slug: string, ext: "xlsx" | "pdf") => `/sablonlar/dosya/${slug}.${ext}`;

export function getTemplate(slug: string): Template {
  const template = TEMPLATES.find((item) => item.slug === slug);
  if (!template) throw new Error(`Bilinmeyen şablon: ${slug}`);
  return template;
}
