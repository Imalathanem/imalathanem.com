export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "İmalathanem nedir?",
    answer:
      "İmalathanem, küçük atölye ve imalathaneler için iş emri, üretim, sevkiyat ve iş tamamlama adımlarını tek panelde yürüten bir yönetim yazılımıdır.",
  },
  {
    question: "İş emri nasıl yürür?",
    answer:
      "Önce iş emri girilir, ardından üretime gönderilir. Ürün hazır olunca sevkiyat başlar; teslim bitince iş tamamlanır. Dört adım sırayla kayda geçer.",
  },
  {
    question: "Kimler için uygun?",
    answer:
      "Tek kullanıcılı küçük atölyelerden çok hatlı imalathanelere kadar. Başlangıç, Atölye ve İmalathane paketleri ölçeğe göre ayrılır.",
  },
  {
    question: "Ücretsiz deneyebilir miyim?",
    answer:
      "Evet. Kayıttan sonra 15 gün boyunca tüm modüller açıktır ve kart bilgisi istenmez. Süre bitince puantaj ücretsiz kalır, diğer modüller için paket gerekir.",
  },
  {
    question: "Kurulum ve giriş nereden?",
    answer:
      "Hemen başla ile kayıt olunur, Giriş ile panele bağlanılır. Ana site tanıtım ve blog içindir; üretim paneli ayrı uygulamadadır.",
  },
];
