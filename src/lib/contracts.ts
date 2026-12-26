// İndirilebilir sözleşme örnekleri. Hem /sozlesmeler sayfaları hem de `scripts/sablonlar.ts`
// üreticisi bu yapıyı okur; Word, PDF ve sayfadaki metin aynı kaynaktan çıkar.
// Metin değişince `npm run sablonlar` ile dosyaları yeniden üret.
//
// Yasal dayanak (mevzuat.gov.tr metinlerinden kontrol: 2026-12-27):
// 6098 sayılı TBK m. 177-182 ve 470-485, 6502 sayılı Kanun m. 5, 11, 12, 15, 47, 68, 73,
// 6100 sayılı HMK m. 17-18, 488 sayılı Damga Vergisi Kanunu m. 3, 5, 10.

import type { FaqItem } from "./faq";

export interface ContractTable {
  columns: { label: string; width: number }[];
  /** Boş satır sayısı. */
  rows: number;
}

export interface ContractClause {
  heading: string;
  /** Her öğe numaralı bir fıkradır (2.1, 2.2 ...). */
  items: string[];
  /** Fıkralardan sonra gelen, elle doldurulan tablo. */
  table?: ContractTable;
}

export interface Contract {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  /** Müşteri tüketici olabiliyorsa evde imza uyarısı gösterilir. */
  consumer: boolean;
  parties: { name: string; fields: string[] }[];
  clauses: ContractClause[];
  /** Sayfadaki "nasıl doldurulur" adımları. */
  steps: string[];
  guide: { heading: string; paragraphs: string[] };
  faqs: FaqItem[];
  /** Araç ve şablon bağlantıları (slug). */
  tools: string[];
  templates: string[];
}

export const CONTRACT_NOTICE =
  "Bu metin genel bir örnektir, hukuki danışmanlık değildir. İşinize göre düzenleyin; tutarı yüksek ya da özel koşullu işlerde imzadan önce bir avukata danışın.";

export const CONSUMER_NOTICE =
  "Müşteriniz tüketiciyse dikkat: Müşterinin evinde ya da evdeki görüşmenin hemen ardından kurulan sözleşmeler 6502 sayılı Kanun'un 47. maddesindeki özel kurallara girebilir. Bu kurallar yetki belgesi, zorunlu bilgiler ve müşterinin el yazısıyla beyanını kapsar. Bu örnek o koşulları karşılamak için hazırlanmadı.";

/** Elle doldurulan boşluk; S yüzde gibi kısa değerler içindir. */
const B = "………………………";
const S = "………";

const WORKSHOP = {
  name: "Atölye",
  fields: ["Ad soyad / unvan", "Vergi dairesi ve no", "Adres", "Telefon ve e-posta"],
};
const CUSTOMER = {
  name: "Müşteri",
  fields: ["Ad soyad / unvan", "T.C. kimlik no / vergi no", "Adres", "Telefon ve e-posta"],
};

const PAYMENT: ContractClause = {
  heading: "Bedel ve ödeme",
  items: [
    `İşin toplam bedeli KDV dahil ${B} TL'dir. Nakliye ve montaj bu bedele dahildir / dahil değildir (uygun olmayanı çizin).`,
    `Ödeme planı: sözleşme imzalanırken ${B} TL, ${B} aşamasında ${B} TL, teslimde ${B} TL.`,
    "İmza sırasında ödenen tutar toplam bedelden düşülür. Bu tutar cayma parası değildir.",
    "Atölye, aldığı her ödeme için belge verir.",
  ],
};

const CHANGES: ContractClause = {
  heading: "Değişiklik ve ek işler",
  items: [
    "Ölçü, malzeme, model veya adet değişikliği iki tarafın yazılı onayıyla yapılır. Mesaj veya e-posta ile verilen açık onay da yazılı onay yerine kullanılabilir.",
    "Değişikliğin bedele ve teslim tarihine etkisi, iş yapılmadan önce Müşteri'ye bildirilir. Onaylanmayan ek iş için bedel istenmez.",
  ],
};

const DELAY: ContractClause = {
  heading: "Gecikme",
  items: [
    `Atölye kendi kusuruyla teslim tarihini geçirirse geciken her gün için ${B} TL gecikme cezası öder. Ceza istenmiyorsa bu fıkra çizilir.`,
    "Müşteri'nin yer teslimini, ölçü onayını veya ödemeyi geciktirmesi hâlinde teslim tarihi aynı süre kadar uzar.",
    "Deprem, yangın, sel gibi tarafların elinde olmayan olaylarda etkilenen taraf durumu gecikmeden bildirir ve taraflar yeni tarih belirler.",
  ],
};

const TERMINATION: ContractClause = {
  heading: "Sözleşmenin sona ermesi",
  items: [
    "Taraflardan biri yükümlülüğünü yerine getirmezse diğer taraf yazılı olarak uygun bir süre verir. Süre sonunda aykırılık sürerse kanundaki haklarını kullanabilir.",
    "Müşteri iş tamamlanmadan vazgeçerse, o güne kadar yapılan işin karşılığı ve Atölye'nin belgelediği zarar hesaplanır. Fazla ödenen tutar Müşteri'ye geri verilir.",
    "Sözleşme Atölye'nin kusuruyla sona ererse Müşteri'nin iade ve tazminat hakları saklıdır.",
  ],
};

const CONSUMER_DEFECTS = [
  "Müşteri teslimde işi Atölye ile birlikte kontrol eder. Görülen eksik ve kusurlar teslim tutanağına yazılır.",
  "Sonradan ortaya çıkan ayıplar gecikmeden Atölye'ye bildirilir.",
  "Müşteri'nin ayıplı mal ve hizmetten doğan kanuni hakları saklıdır. Bu sözleşmenin hiçbir maddesi bu hakları sınırlamaz.",
];

const MIXED_DISPUTE: ContractClause = {
  heading: "Uyuşmazlık",
  items: [
    "Müşteri tüketici ise başvuru yeri, uyuşmazlığın değerine göre tüketici hakem heyeti veya tüketici mahkemesidir.",
    `İki taraf da tacir ise ${B} mahkemeleri yetkilidir. Diğer durumlarda kanundaki yetki kuralları uygulanır.`,
  ],
};

const CONSUMER_DISPUTE: ContractClause = {
  heading: "Uyuşmazlık",
  items: [
    "Taraflar anlaşmazlığı önce görüşerek çözmeye çalışır.",
    "Müşteri tüketici ise uyuşmazlığın değerine göre tüketici hakem heyetine veya tüketici mahkemesine başvurabilir. Diğer durumlarda kanundaki yetki kuralları uygulanır.",
  ],
};

const COPIES: ContractClause = {
  heading: "Ekler ve imza",
  items: [
    `Ekler: ${B} (ölçü formu, çizim, teklif, numune fotoğrafı). Ekler sözleşmenin parçasıdır.`,
    "Tarafların kişisel bilgileri yalnızca bu işin yürütülmesi ve yasal yükümlülükler için kullanılır.",
    `Sözleşme ${B} tarihinde, ${B} adresinde iki nüsha olarak imzalanmış ve birer nüshası taraflara verilmiştir.`,
  ],
};

const FAQ_HOME: FaqItem = {
  question: "Sözleşmeyi müşterinin evinde imzalatabilir miyim?",
  answer:
    "Müşteriniz tüketiciyse bu örnekle yapmayın. Evde ya da evdeki görüşmenin hemen ardından kurulan sözleşmeler 6502 sayılı Kanun'un 47. maddesine girebilir; yetki belgesi ve zorunlu içerik ister. Ölçü almaya gidiyorsanız süreci bir avukata ya da Ticaret İl Müdürlüğü'ne sorun.",
};
const FAQ_STAMP: FaqItem = {
  question: "Sözleşme için damga vergisi ödenir mi?",
  answer:
    "Üzerinde belli bir tutar yazan sözleşmeler kural olarak damga vergisine tabidir. Kanunda istisnalar da vardır. Kendi durumunuzu mali müşavirinize sorun.",
};
const FAQ_DEPOSIT: FaqItem = {
  question: "Müşteri vazgeçerse kapora yanar mı?",
  answer:
    "Kendiliğinden yanmaz. Türk Borçlar Kanunu'na göre imzada verilen para, aksi kararlaştırılmadıkça cayma parası sayılmaz ve alacaktan düşülür. Bu örnekte vazgeçme hâlinde yapılan iş ve belgelenen zarar hesaplanır, artan para geri verilir.",
};
const FAQ_NOTARY: FaqItem = {
  question: "Sözleşmenin noterde yapılması gerekir mi?",
  answer:
    "Bu tür bir imalat sözleşmesi için kanunda genel bir noter şartı yoktur. İki nüsha hazırlayın, her sayfayı iki tarafa da imzalatın ve birini karşı tarafa verin.",
};

export const CONTRACTS: Contract[] = [
  {
    slug: "mermer-tezgah-sozlesmesi",
    title: "Mermer Tezgâh Sözleşmesi Örneği (Word ve PDF)",
    shortTitle: "Mermer tezgâh sözleşmesi",
    description:
      "Mermerciler için ücretsiz mutfak ve banyo tezgâhı sözleşmesi örneği. Taş, ölçü, eviye kesimi, ödeme, teslim ve montaj maddeleri hazır; Word'de doldurun.",
    consumer: true,
    parties: [WORKSHOP, CUSTOMER],
    clauses: [
      {
        heading: "İşin konusu",
        items: [
          `Atölye, ${B} adresindeki mutfak / banyo için aşağıdaki tezgâh ve parçaları üretip teslim etmeyi, Müşteri de bedelini ödemeyi kabul eder.`,
          "Tablodaki metrekare net ölçüdür. Kesim firesi bedelin içindedir ve sonradan ayrıca istenmez.",
        ],
        table: {
          columns: [
            { label: "Parça", width: 28 },
            { label: "Boy (cm)", width: 13 },
            { label: "En (cm)", width: 13 },
            { label: "Adet", width: 10 },
            { label: "m²", width: 11 },
            { label: "Not", width: 25 },
          ],
          rows: 6,
        },
      },
      {
        heading: "Taş ve işçilik",
        items: [
          `Taşın cinsi ve ticari adı: ${B}. Kalınlık: ${B} cm. Yüzey: ${B}. Kenar biçimi: ${B}.`,
          "Doğal taşta renk, ton ve damar plakadan plakaya değişir. Müşteri kullanılacak plakayı veya numuneyi görmüş, fotoğrafı sözleşmeye eklenmiştir.",
          `Ek yeri sayısı ve konumu: ${B}. Damar yönü: ${B}. Ek yerleri ekteki çizimde gösterilir.`,
        ],
      },
      {
        heading: "Ölçü, eviye ve ocak",
        items: [
          `Kesin ölçü, dolaplar yerine sabitlendikten sonra ${B} tarihinde Atölye tarafından alınır. Ölçünün doğruluğundan Atölye sorumludur.`,
          `Eviye marka ve modeli: ${B}, montaj biçimi: ${B}. Ocak marka ve modeli: ${B}.`,
          "Müşteri, eviye ve ocağı veya bunların kesim şablonunu üretimden önce Atölye'ye verir. Ürün sonradan değişirse yeni kesim ek iş sayılır.",
        ],
      },
      PAYMENT,
      {
        heading: "Teslim ve montaj",
        items: [
          `Tezgâh en geç ${B} tarihinde teslim edilir. Montajı Atölye / Müşteri yapar (uygun olmayanı çizin).`,
          "Müşteri, montaj günü dolapların sabit ve terazide, çalışma alanının boş olmasını sağlar. Kat, asansör ve taşıma koşullarını önceden bildirir.",
          "Su, gaz ve elektrik bağlantıları, ayrıca yazılmadıkça işe dahil değildir.",
          "Taş, teslim edilene kadar Atölye'nin sorumluluğundadır.",
        ],
      },
      CHANGES,
      {
        heading: "Kontrol, ayıp ve bakım",
        items: [
          ...CONSUMER_DEFECTS,
          "Atölye; leke, asit, ısı ve darbeye karşı bakım kurallarını teslimde Müşteri'ye yazılı verir.",
        ],
      },
      DELAY,
      TERMINATION,
      CONSUMER_DISPUTE,
      COPIES,
    ],
    steps: [
      "Tarafların bilgilerini ve işin yapılacağı adresi yazın.",
      "Tezgâh, süpürgelik ve ön alını ayrı satırlara girin. Her parçanın boyunu, enini ve adedini yazın.",
      "Taşın adını, kalınlığını ve kenar biçimini doldurun. Müşterinin gördüğü plakanın fotoğrafını ekleyin.",
      "Eviye ve ocağın modelini yazın. Henüz alınmadıysa kesimden önce tamamlayın.",
      "Ödeme planını ve teslim tarihini yazın, kullanmayacağınız seçenekleri çizin. Her sayfayı iki tarafa da imzalatın.",
    ],
    guide: {
      heading: "Mermer tezgâh sözleşmesinde neler yazmalı?",
      paragraphs: [
        "Tezgâh işinde anlaşmazlık çoğunlukla dört konudan çıkar: damar ve ton farkı, ek yeri, eviye kesimi ve montaj günü hazır olmayan dolap. Bu dördü sözleşmede açıkça yazarsa iki taraf da ne aldığını ve ne verdiğini bilir.",
        "Doğal taşta ton farkı olağandır. Yine de tek cümlelik bir uyarı yerine müşteriye plakayı gösterip fotoğrafını eklemek daha sağlamdır. Kırık, yanlış ölçü ya da hatalı kesim ise ton farkı sayılmaz.",
        "Metrekareyi net yazın ve fireyi fiyatın içinde hesaplayın. Müşteri sözleşmede gördüğü tutarı öder, siz de fireyi sonradan anlatmak zorunda kalmazsınız.",
      ],
    },
    faqs: [
      FAQ_HOME,
      {
        question: "Damar ve renk farkı ayıp sayılır mı?",
        answer:
          "Doğal taşın olağan farkları ile kusur aynı şey değildir, ancak her olay kendi koşullarına göre değerlendirilir. Müşteriye kullanılacak plakayı gösterin ve onaylı fotoğrafı sözleşmeye ekleyin.",
      },
      FAQ_DEPOSIT,
      FAQ_STAMP,
      FAQ_NOTARY,
    ],
    tools: ["mermer-tezgah-metrekare-hesaplama", "teklif-maliyet-hesaplama"],
    templates: ["teklif-formu", "is-emri-formu"],
  },
  {
    slug: "mermer-merdiven-kaplama-sozlesmesi",
    title: "Mermer Merdiven ve Kaplama Sözleşmesi Örneği (Word ve PDF)",
    shortTitle: "Mermer merdiven ve kaplama sözleşmesi",
    description:
      "Merdiven, denizlik, zemin ve duvar kaplaması yapan mermerciler için ücretsiz sözleşme örneği. Birim fiyat, hakediş, şantiye ve teslim maddeleriyle Word ve PDF.",
    consumer: true,
    parties: [WORKSHOP, CUSTOMER],
    clauses: [
      {
        heading: "İşin konusu",
        items: [
          `Atölye, ${B} adresindeki yapıda aşağıdaki taş işlerini yapmayı, Müşteri de bedelini ödemeyi kabul eder.`,
          "Miktarlar yaklaşık yazılmışsa kesin miktar, iş bitince birlikte ölçülerek belirlenir.",
        ],
        table: {
          columns: [
            { label: "İş kalemi", width: 34 },
            { label: "Birim (m², mt, adet)", width: 18 },
            { label: "Miktar", width: 13 },
            { label: "Birim fiyat (TL)", width: 17 },
            { label: "Tutar (TL)", width: 18 },
          ],
          rows: 7,
        },
      },
      {
        heading: "Malzeme",
        items: [
          `Basamak: ${B}, kalınlık ${B} cm. Rıht: ${B}, kalınlık ${B} cm. Kaplama: ${B}, kalınlık ${B} cm.`,
          `Yüzey işlemi: ${B}. Kaydırmaz bant veya kanal: var / yok (uygun olmayanı çizin).`,
          "Taşı Atölye / Müşteri sağlar (uygun olmayanı çizin). Taşı Müşteri sağlarsa Atölye gördüğü kusuru kesimden önce bildirir, artan taşı geri verir.",
          "Kullanılacak taşın numunesi iki tarafça onaylanır ve iş bitene kadar saklanır.",
        ],
      },
      {
        heading: "Yerin hazırlanması",
        items: [
          `Müşteri, çalışma alanını ${B} tarihinde kaba işi bitmiş, temiz ve ölçü almaya uygun durumda teslim eder.`,
          "Su, elektrik, taşların konacağı yer ve gerekiyorsa vinç veya asansör Müşteri tarafından sağlanır. Farklı anlaşma varsa eke yazılır.",
          "Atölye, zeminde işi etkileyecek bir kusur görürse işe başlamadan yazılı olarak bildirir.",
          "Her taraf kendi çalışanlarının iş sağlığı ve güvenliği yükümlülüklerini yerine getirir.",
        ],
      },
      {
        heading: "Bedel ve ödeme",
        items: [
          `Bedel götürü olarak KDV dahil ${B} TL'dir / tablodaki KDV dahil birim fiyatlarla hesaplanır (uygun olmayanı çizin).`,
          `İmzada ${B} TL ön ödeme yapılır. Bu tutar toplam bedelden düşülür ve cayma parası değildir.`,
          `Kalan bedel, birlikte ölçülen tamamlanmış iş üzerinden ${B} günde bir / iş sonunda ödenir (uygun olmayanı çizin).`,
        ],
      },
      {
        heading: "Süre ve teslim",
        items: [
          `İşe ${B} tarihinde başlanır, iş ${B} tarihinde bitirilir.`,
          "İş bitince taraflar alanı birlikte gezer, eksikleri ve bunların giderileceği tarihi teslim tutanağına yazar.",
          "Biten bölümler üzerinde başka ekip çalışacaksa koruma önlemini Müşteri alır.",
        ],
      },
      CHANGES,
      { heading: "Kontrol ve ayıp", items: CONSUMER_DEFECTS },
      DELAY,
      TERMINATION,
      MIXED_DISPUTE,
      COPIES,
    ],
    steps: [
      "Yapının adresini yazın, her iş kalemini ayrı satıra girin. Basamak ve rıhtı birleştirmeyin.",
      "Birim olarak metrekare, metretül ya da adet seçin. Aynı kalemde iki farklı birim kullanmayın.",
      "Götürü bedel ile birim fiyattan birini seçip diğerini çizin.",
      "Şantiyenin hazır olacağı günü ve başlama tarihini yazın.",
      "Taş numunesini onaylatın, iş bitince ölçüyü müşteriyle birlikte alın.",
    ],
    guide: {
      heading: "Götürü bedel mi, birim fiyat mı?",
      paragraphs: [
        "Ölçüsü kesinleşmiş küçük bir merdivende götürü bedel iki taraf için de basittir. Türk Borçlar Kanunu'na göre götürü bedelde iş beklenenden fazla emek istese bile yüklenici kural olarak fiyat artışı isteyemez. Bu yüzden ölçü almadan götürü fiyat vermeyin.",
        "Kaplama ve şantiye işlerinde miktar sonradan değişebilir. Birim fiyatla anlaşıp biten işi birlikte ölçmek daha açıktır. Ölçü tutanağını o gün imzalatın.",
        "Teslim edilen basamakların üzerinde boyacı ya da başka bir ekip çalışacaksa korumayı kimin yapacağını yazın. Sonradan çıkan çizik ve lekede en çok bu nokta tartışılır.",
      ],
    },
    faqs: [
      {
        question: "Müteahhitle yapılan işte de kullanılabilir mi?",
        answer:
          "Evet. Uyuşmazlık maddesinde tüketici ve tacir için ayrı seçenek var. Büyük şantiyelerde iş güvenliği, sigorta ve teminat koşulları için ek madde gerekebilir; metni bir avukata gösterin.",
      },
      FAQ_HOME,
      {
        question: "Miktar sözleşmedekinden fazla çıkarsa ne olur?",
        answer:
          "Birim fiyat seçildiyse bedel, birlikte ölçülen miktara göre hesaplanır. Götürü bedel seçildiyse yalnızca iki tarafın onayladığı ek işler bedele eklenir.",
      },
      FAQ_STAMP,
      FAQ_NOTARY,
    ],
    tools: ["teklif-maliyet-hesaplama", "termin-hesaplama"],
    templates: ["teklif-formu", "uretim-takip-cizelgesi"],
  },
  {
    slug: "mobilya-mutfak-dolabi-sozlesmesi",
    title: "Mobilya ve Mutfak Dolabı Sözleşmesi Örneği (Word ve PDF)",
    shortTitle: "Mobilya ve mutfak dolabı sözleşmesi",
    description:
      "Mobilyacı ve marangozlar için ücretsiz sipariş sözleşmesi örneği. Mutfak dolabı, gardırop ve özel ölçü mobilyada malzeme, ödeme, teslim ve montaj maddeleri hazır.",
    consumer: true,
    parties: [WORKSHOP, CUSTOMER],
    clauses: [
      {
        heading: "İşin konusu",
        items: [
          `Atölye, ${B} adresi için aşağıdaki mobilyaları Müşteri'nin onayladığı çizime göre üretmeyi, Müşteri de bedelini ödemeyi kabul eder.`,
          "Onaylı çizim, ölçü ve renk numarası bu sözleşmenin ekidir.",
        ],
        table: {
          columns: [
            { label: "Mobilya", width: 28 },
            { label: "En × boy × derinlik (cm)", width: 24 },
            { label: "Adet", width: 9 },
            { label: "Gövde / kapak", width: 21 },
            { label: "Tutar (TL)", width: 18 },
          ],
          rows: 6,
        },
      },
      {
        heading: "Malzeme ve donanım",
        items: [
          `Gövde malzemesi: ${B}. Kapak malzemesi: ${B}. Renk ve kod: ${B}. Kenar bandı: ${B}.`,
          `Menteşe ve ray markası: ${B}. Kulp modeli: ${B}.`,
          "Yazılı malzeme bulunamazsa Atölye eş değer bir seçenek önerir. Müşteri onaylamadan başka malzeme kullanılamaz.",
          `Tezgâh, eviye, ankastre cihaz ve aydınlatmadan işe dahil olanlar: ${B}.`,
        ],
      },
      {
        heading: "Ölçü ve onay",
        items: [
          `Kesin ölçü ${B} tarihinde Atölye tarafından alınır. Ölçünün doğruluğundan Atölye sorumludur.`,
          "Üretim, Müşteri çizimi ve rengi onayladıktan sonra başlar.",
          "Ankastre cihazların ölçüleri ile su, gaz ve priz yerleri üretimden önce Müşteri tarafından bildirilir.",
        ],
      },
      PAYMENT,
      {
        heading: "Teslim ve montaj",
        items: [
          `Mobilyalar en geç ${B} tarihinde teslim edilir. Montaj ${B} iş günü sürer.`,
          "Müşteri, montaj günü alanın boş, zemin ve boya işinin bitmiş olmasını sağlar.",
          "Eski mobilyanın sökülmesi ve taşınması işe dahildir / dahil değildir (uygun olmayanı çizin).",
          "Montaj sonunda kapak, çekmece ve ray ayarları Müşteri ile birlikte denenir.",
        ],
      },
      CHANGES,
      {
        heading: "Kontrol, ayıp ve garanti",
        items: [
          ...CONSUMER_DEFECTS,
          `Atölye, kanuni haklara ek olarak ${B} süreyle ücretsiz ayar ve bakım yapar. Ek hizmet verilmiyorsa bu fıkra çizilir.`,
        ],
      },
      DELAY,
      TERMINATION,
      CONSUMER_DISPUTE,
      COPIES,
    ],
    steps: [
      "Her dolabı ya da mobilyayı ayrı satıra yazın, ölçüyü santimetre olarak girin.",
      "Gövde, kapak, renk kodu ve donanım markasını yazın. \"Birinci sınıf malzeme\" gibi belirsiz ifade kullanmayın.",
      "Çizimi ve renk numunesini müşteriye onaylatıp sözleşmeye ekleyin.",
      "Tezgâh, ankastre ve söküm işinin dahil olup olmadığını işaretleyin.",
      "Ödeme planını, teslim tarihini ve montaj süresini yazıp iki nüsha imzalatın.",
    ],
    guide: {
      heading: "Mobilya sözleşmesinde en çok unutulanlar",
      paragraphs: [
        "Müşteri çoğu zaman tezgâhın, aydınlatmanın ya da eski dolabın sökümünün fiyata dahil olduğunu düşünür. Dahil olanları tek tek yazmak, montaj günü çıkan tartışmayı baştan önler.",
        "Malzemeyi marka ve kodla yazın. Aynı renk adı farklı üreticilerde başka tonda olabilir. Menteşe ve ray markası da fiyatı değiştirdiği için sözleşmede yer almalıdır.",
        "Onay tarihini takip edin. Müşteri rengi iki hafta geç seçerse teslim tarihi de kayar. Örnekteki gecikme maddesi bunu iki taraf için açık hâle getirir.",
      ],
    },
    faqs: [
      FAQ_HOME,
      {
        question: "Özel ölçü mobilyada müşteri siparişten vazgeçebilir mi?",
        answer:
          "Türk Borçlar Kanunu iş sahibine, yapılan kısmın karşılığını ödemek ve yüklenicinin zararını gidermek koşuluyla iş bitmeden fesih hakkı tanır. Ev ziyaretinde ya da internetten kurulan sözleşmelerde ayrıca tüketici mevzuatına bakmak gerekir.",
      },
      FAQ_DEPOSIT,
      FAQ_STAMP,
      FAQ_NOTARY,
    ],
    tools: ["teklif-maliyet-hesaplama", "termin-hesaplama"],
    templates: ["teklif-formu", "is-emri-formu"],
  },
  {
    slug: "fason-uretim-sozlesmesi",
    title: "Fason Üretim Sözleşmesi Örneği (Word ve PDF)",
    shortTitle: "Fason üretim sözleşmesi",
    description:
      "Fason iş veren ve yapan atölyeler için ücretsiz sözleşme örneği. Malzeme teslimi, fire, numune onayı, kalite, KDV tevkifatı ve gizlilik maddeleriyle Word ve PDF.",
    consumer: false,
    parties: [
      { name: "İş Sahibi", fields: ["Unvan", "Vergi dairesi ve no", "Adres", "Yetkili, telefon ve e-posta"] },
      { name: "Fasoncu", fields: ["Unvan", "Vergi dairesi ve no", "Adres", "Yetkili, telefon ve e-posta"] },
    ],
    clauses: [
      {
        heading: "İşin konusu",
        items: [
          "Fasoncu, aşağıdaki ürün veya işlemleri İş Sahibi'nin verdiği teknik bilgiye göre yapmayı, İş Sahibi de bedelini ödemeyi kabul eder.",
          "Sonraki siparişler yazılı sipariş formuyla verilir. Formda farklı bir koşul yoksa bu sözleşme uygulanır.",
        ],
        table: {
          columns: [
            { label: "Ürün / işlem", width: 34 },
            { label: "Adet", width: 12 },
            { label: "Birim fiyat (TL, KDV hariç)", width: 20 },
            { label: "Teslim tarihi", width: 17 },
            { label: "Not", width: 17 },
          ],
          rows: 6,
        },
      },
      {
        heading: "Malzeme ve fire",
        items: [
          `İş Sahibi'nin sağladığı malzeme: ${B}. Fasoncu'nun sağladığı malzeme: ${B}.`,
          "Malzeme miktarı yazılarak teslim edilir. İş Sahibi'nin verdiği malzeme, kalıp ve aparatın mülkiyeti İş Sahibi'nde kalır.",
          "Fasoncu malzemeyi teslimde kontrol eder. Eksik veya kusurlu malzemeyi, sonradan fark ettiği sorunu da hemen bildirir.",
          `Kabul edilen fire oranı en çok %${S}'dir. Fasoncu'nun kusuru yüzünden bu oranın üstüne çıkan fire Fasoncu'ya aittir.`,
          "İş bitince kullanılan, fire olan ve artan malzemenin dökümü verilir. Artan malzeme geri teslim edilir.",
        ],
      },
      {
        heading: "Numune ve kalite",
        items: [
          "Seri üretim, İş Sahibi ilk numuneyi yazılı olarak onayladıktan sonra başlar.",
          `Ölçü toleransı: ${B}. Kabul edilebilir hatalı ürün oranı: %${S}.`,
          "İş Sahibi, iş saatlerinde ve önceden haber vererek üretimi yerinde kontrol edebilir.",
        ],
      },
      {
        heading: "Bedel ve ödeme",
        items: [
          "Bedel, teslim alınan sağlam adet ile birim fiyat çarpılarak hesaplanır. KDV ayrıca eklenir.",
          "İşlem KDV tevkifatına giriyorsa fatura ve ödeme buna göre düzenlenir.",
          `Ödeme, fatura tarihinden itibaren ${B} gün içinde Fasoncu'nun ${B} numaralı hesabına yapılır.`,
        ],
      },
      {
        heading: "Teslim",
        items: [
          `Ürünler ${B} adresinde, irsaliye ve sayım ile teslim edilir. Nakliye ${B} tarafından karşılanır.`,
          "Fasoncu gecikme ihtimalini öğrendiği anda İş Sahibi'ne bildirir.",
          `Fasoncu kendi kusuruyla gecikirse geciken ürün bedelinin günlük %${S} oranında gecikme cezası öder. Toplam ceza geciken ürün bedelinin %${S} oranını geçemez.`,
          "İş Sahibi'nin geç verdiği malzeme, bilgi veya onay teslim tarihini aynı süre kadar uzatır.",
        ],
      },
      {
        heading: "Kontrol ve hatalı ürün",
        items: [
          `İş Sahibi ürünleri teslimden sonra ${B} iş günü içinde kontrol eder ve gördüğü hataları yazılı bildirir. Sonradan ortaya çıkan gizli hatalar öğrenilince gecikmeden bildirilir.`,
          "Fasoncu'nun kusurundan doğan hatalar uygun sürede ücretsiz düzeltilir. Düzeltilemeyen ürünün bedeli ödenmez; tarafların tazminat hakkı saklıdır.",
          "Verilen malzeme veya talimattan doğan hatada Fasoncu, sorunu zamanında yazılı bildirmişse sorumlu tutulmaz.",
        ],
      },
      {
        heading: "Alt fason, gizlilik ve çalışanlar",
        items: [
          "Fasoncu işi, İş Sahibi'nin yazılı izni olmadan başka bir atölyeye veremez.",
          "Model, çizim, kalıp, müşteri ve fiyat bilgileri yalnızca bu iş için kullanılır, üçüncü kişilere verilmez. Bu yükümlülük sözleşme bittikten sonra da sürer.",
          "Fasoncu; çalışanlarının ücret, sigorta, iş sağlığı ve güvenliği yükümlülüklerini kendisi yerine getirir.",
        ],
      },
      {
        heading: "Süre ve sona erme",
        items: [
          `Sözleşme ${B} tarihinde başlar, ${B} tarihine kadar geçerlidir. Taraflar ${B} gün önceden yazılı bildirimle sona erdirebilir; verilmiş siparişler tamamlanır.`,
          "Bir taraf yükümlülüğünü yerine getirmezse diğer taraf yazılı olarak uygun süre verir. Aykırılık sürerse kanundaki haklarını kullanabilir.",
          "Sözleşme bitince malzeme, kalıp, çizim ve numuneler sayılarak geri verilir, hesap kapatılır.",
        ],
      },
      {
        heading: "Uyuşmazlık",
        items: [
          `İki taraf da tacir ise uyuşmazlıklarda ${B} mahkemeleri yetkilidir. Taraflardan biri tacir değilse kanundaki yetki kuralları uygulanır.`,
        ],
      },
      COPIES,
    ],
    steps: [
      "Ürün ya da işlemi, adedi, birim fiyatı ve teslim tarihini tabloya yazın.",
      "Malzemeyi kimin verdiğini ve kabul edilen fire oranını belirleyin.",
      "Tolerans ve hatalı ürün oranını yazın, onaylı numunenin fotoğrafını ekleyin.",
      "Ödeme gününü ve gecikme cezasını doldurun. Ceza istemiyorsanız fıkrayı çizin.",
      "Tevkifat durumunu mali müşavirinize sorun, sözleşmeyi imza yetkisi olan kişilere imzalatın.",
    ],
    guide: {
      heading: "Fason işte sözleşme neyi çözer?",
      paragraphs: [
        "Fason işte malzeme çoğunlukla iş sahibinindir ama fasoncunun atölyesinde durur. Kaç metre kumaş, kaç plaka ya da kaç kilo sac verildiği yazılmadıysa iş sonunda eksik malzeme kimsenin üstüne almadığı bir konuya dönüşür.",
        "Fire oranı ve numune onayı aynı nedenle önemlidir. Oran yazılıysa fazla fire hesaplanabilir. Numune onaylıysa seri üretimin neye göre kontrol edileceği bellidir.",
        "Sürekli çalışılan bir atölyeyle her sipariş için yeni sözleşme yapmak gerekmez. Bu örnekte çerçeve bir kez imzalanır, sonraki işler sipariş formuyla verilir.",
      ],
    },
    faqs: [
      {
        question: "Fason işte KDV tevkifatı uygulanır mı?",
        answer:
          "İşin türüne ve tarafların durumuna göre değişir. Hesabı sitedeki KDV tevkifat aracıyla yapabilir, uygulanıp uygulanmayacağını mali müşavirinizle kesinleştirebilirsiniz.",
      },
      {
        question: "Yetkili mahkemeyi her zaman sözleşmeyle seçebilir miyiz?",
        answer:
          "Hayır. Hukuk Muhakemeleri Kanunu'na göre yetki sözleşmesini tacirler ve kamu tüzel kişileri yapabilir. Taraflardan biri tacir değilse kanundaki genel kurallar uygulanır.",
      },
      {
        question: "Gecikme cezasını istediğimiz kadar yazabilir miyiz?",
        answer:
          "Tutarı taraflar belirler. Türk Borçlar Kanunu'na göre hâkim aşırı bulduğu cezayı indirir; tacirler için farklı kurallar olabilir. İşin bedeliyle orantılı bir oran ve üst sınır yazın.",
      },
      FAQ_STAMP,
      FAQ_NOTARY,
    ],
    tools: ["kdv-tevkifat-hesaplama", "parca-basi-ucret-hesaplama"],
    templates: ["sevkiyat-takip-listesi", "is-emri-formu"],
  },
  {
    slug: "imalat-montaj-sozlesmesi",
    title: "İmalat ve Montaj Sözleşmesi Örneği (Word ve PDF)",
    shortTitle: "İmalat ve montaj sözleşmesi",
    description:
      "Siparişe göre üretim yapan atölyeler için ücretsiz genel imalat ve montaj sözleşmesi örneği. Metal, cam, ahşap ve reklam işlerine uyar; Word'de düzenleyin.",
    consumer: true,
    parties: [WORKSHOP, CUSTOMER],
    clauses: [
      {
        heading: "İşin konusu",
        items: [
          `Atölye, aşağıdaki işleri ekteki çizim ve teknik bilgiye göre üretmeyi ve ${B} adresine monte etmeyi, Müşteri de bedelini ödemeyi kabul eder.`,
          "Tabloda ve eklerde yazmayan işler sözleşmeye dahil değildir.",
        ],
        table: {
          columns: [
            { label: "Ürün / iş", width: 30 },
            { label: "Ölçü ve malzeme", width: 28 },
            { label: "Adet", width: 10 },
            { label: "Birim fiyat (TL)", width: 16 },
            { label: "Tutar (TL)", width: 16 },
          ],
          rows: 7,
        },
      },
      {
        heading: "Malzeme ve çizim",
        items: [
          `Kullanılacak malzeme, kalite ve kalınlık: ${B}. Yüzey işlemi ve renk: ${B}.`,
          "Üretim, Müşteri çizimi yazılı olarak onayladıktan sonra başlar.",
          "Malzemeyi Müşteri sağlarsa Atölye gördüğü kusuru hemen bildirir, malzemeyi özenle kullanır ve artanı geri verir.",
        ],
      },
      PAYMENT,
      {
        heading: "Teslim ve montaj",
        items: [
          `Üretim ${B} tarihinde tamamlanır, montaj en geç ${B} tarihinde bitirilir.`,
          "Müşteri montaj yerini boş ve çalışmaya uygun durumda hazırlar; elektrik ve ulaşım imkânı sağlar. Gerekli izinleri kimin alacağı eke yazılır.",
          "Duvar, zemin veya taşıyıcı işe uygun değilse Atölye montajdan önce yazılı olarak bildirir.",
          "Montaj bitince ürün birlikte denenir ve teslim tutanağı imzalanır.",
        ],
      },
      CHANGES,
      { heading: "Kontrol ve ayıp", items: CONSUMER_DEFECTS },
      DELAY,
      TERMINATION,
      MIXED_DISPUTE,
      COPIES,
    ],
    steps: [
      "Yapılacak her işi ayrı satıra yazın, ölçü ve malzemeyi belirtin.",
      "Onaylı çizimi ekleyin ve ekler maddesine adını yazın.",
      "Ödemeyi aşamalara bölün: imza, üretim sonu ve teslim gibi.",
      "Üretim ve montaj tarihlerini ayrı yazın. Montaj yerini kimin hazırlayacağını netleştirin.",
      "Uymayan seçenekleri çizin, iki nüsha hazırlayıp her sayfayı imzalatın.",
    ],
    guide: {
      heading: "Teklif formu varken sözleşme gerekir mi?",
      paragraphs: [
        "Teklif fiyatı ve kapsamı anlatır. Sözleşme bunlara değişiklik, gecikme, teslim ve vazgeçme durumunda ne olacağını ekler. Küçük işlerde onaylı teklif yetebilir; montajlı ve aşamalı ödemeli işlerde sözleşme yapmak daha güvenlidir.",
        "Teklifi sözleşmeye ek yapabilirsiniz. Bu durumda iki belgedeki tutar, KDV ve teslim tarihi aynı olmalıdır.",
        "İşin sonunda kısa bir teslim tutanağı imzalatın. Teslim tarihi hem son ödemenin hem de ayıp sürelerinin başlangıcı için önemlidir.",
      ],
    },
    faqs: [
      {
        question: "Bu örnek hangi işlere uyar?",
        answer:
          "Ferforje, korkuluk, çelik raf, cam, tabela ve ahşap gibi siparişe göre üretilip monte edilen işlere uyar. Mermer, mobilya ve fason işler için ayrı örneklerimiz var.",
      },
      FAQ_HOME,
      FAQ_DEPOSIT,
      FAQ_STAMP,
      FAQ_NOTARY,
    ],
    tools: ["teklif-maliyet-hesaplama", "termin-hesaplama"],
    templates: ["teklif-formu", "is-emri-formu"],
  },
];

export const contractPath = (slug: string) => `/sozlesmeler/${slug}`;

export const contractFile = (slug: string, ext: "docx" | "pdf") => `/sozlesmeler/dosya/${slug}.${ext}`;
