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
      "1–3 kişilik atölyelerden çok hatlı imalathanelere kadar. Başlangıç, Atölye ve İmalathane paketleri ölçeğe göre ayrılır.",
  },
  {
    question: "Kurulum ve giriş nereden?",
    answer:
      "Hemen başla ile kayıt olunur, Giriş ile panele bağlanılır. Ana site tanıtım ve blog içindir; üretim paneli ayrı uygulamadadır.",
  },
];
