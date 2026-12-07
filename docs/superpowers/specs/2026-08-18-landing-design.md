# İmalathanem ana site (pazarlama) — tasarım

Tarih: 2026-08-18  
Kapsam: `imalathanem.com` Astro projesinde tek sayfalık satış / ürün tanıtım sitesi.

## Amaç

Küçük atölye ve imalathane sahiplerine İmalathanem’i tanıtmak. Ürün: üretim, stok, sipariş ve iş emri yönetimi. Bu sitede giriş formu yok. **Giriş** ve **Hemen başla** ayrı panele gider.

## Dışında kalanlar

- Auth, kullanıcı kaydı, React Query, Zod form, API çağrısı
- `api.imalathanem.com` veya `mobile.imalathanem.com` değişikliği
- Çok sayfalı kurumsal site, Next.js’e geçiş
- Gerçek ödeme

## Teknik

- Astro 7 (mevcut repo), Tailwind CSS
- Tek route: `src/pages/index.astro`
- Dil: Türkçe (`html lang="tr"`)
- Panel URL’leri sabit:
  - Giriş: `https://app.imalathanem.com/giris`
  - Kayıt / Hemen başla: `https://app.imalathanem.com/kayit`

## Görsel dil

- Zemin `#F4F1EA`, metin `#12141A`, ikincil `#5C6570`, kart `#EBE6DC`
- Vurgu `#D65A1F` (bakır, maskot turuncusuna yakın)
- Başlık: Fraunces (Google Fonts). Gövde: Figtree (Google Fonts)
- Sticky header, hafif blur. Animasyon: kısa fade-up, abartısız
- Hero görseli kalın çerçeveli (iş emri / pano hissi)
- Ortadaki fiyat kartı bakır çerçeve + “En çok tercih edilen”

## Maskot

Dosya: `public/assets/maskot.jpeg` (mavi-turuncu robot, baret, aletler, göğüste dişli+i).

- Header: küçük maskot + “İmalathanem”
- Hero: büyük maskot, Unsplash fotoğrafının yanında
- Footer: küçük tekrar

JPEG şeffaflık taşımaz. Damalı zemin pikseldeyse uygulama sırasında şeffaf PNG üretilir (`public/assets/maskot.png`) ve sitede PNG kullanılır. Damalı zemin sitede görünmez.

## Sayfa akışı

1. Header — logo, Özellikler, Nasıl çalışır, Fiyatlar, Giriş, Hemen başla
2. Hero — başlık, alt metin, iki CTA, maskot + Unsplash
3. Sorun → çözüm — defter/Excel vs tek panel
4. Özellikler — Üretim, Stok, Sipariş, İş emri
5. Nasıl çalışır — 3 adım
6. Galeri — Unsplash atölye kareleri
7. Fiyatlar — 3 paket
8. Kapanış CTA + footer

## Metin (kilitli)

Hero başlık: **Atölyenin aklı, tek ekranda.**  
Hero alt: İş emri, stok, sipariş ve üretimi defterden çıkar; küçük imalathaneler için sade yönetim.  
Hero butonlar: **Hemen başla** (kayıt URL) / **Özelliklere bak** (`#ozellikler`)

Sorun cümlesi: İşler defterde, stok kafada, sipariş WhatsApp’ta kalmasın.  
Çözüm cümlesi: İmalathanem üretim, stok, sipariş ve iş emrini tek panelde toplar.

Özellikler (kart başlık + tek cümle):

- Üretim: İş emrinden bitmiş ürüne kadar hattı görün.
- Stok: Malzeme ve yarı mamul miktarını güncel tutun.
- Sipariş: Müşteri siparişini iş emrine bağlayın.
- İş emri: Kim neyi, ne zaman yapıyor net olsun.

Nasıl çalışır:

1. Atölyeni ekle
2. İş emri ve stok gir
3. Üretimi ve siparişi takip et

## Fiyatlar (aylık, KDV hariç)

| | Başlangıç | Atölye (önerilen) | İmalathane |
|---|---|---|---|
| Fiyat | ₺1.490 | ₺3.490 | ₺6.990 |
| Kim | 1–3 kişi | büyüyen atölye | çok hatlı üretim |
| Kullanıcı | 1 | 8 | sınırsız |
| | İş emri | + planlama | + çoklu imalathane |
| | Stok | + kritik stok uyarı | + gelişmiş rapor |
| | Sipariş | + müşteri takibi | + öncelikli destek |

Üç pakette **Hemen başla** → kayıt URL. Atölye kartı vurgulu.

## Unsplash görselleri

Kaynak: `images.unsplash.com`, `auto=format&fit=crop`, atölye / üretim / depo. Ofis gülümsetme fotoğrafı yok.

Kullanılacak kareler (photo id):

- Hero: `photo-1504328345606-18bbc8c9d7d1` (tezgah / alet)
- Özellik stok: `photo-1553413077-190dd305871c` (depo)
- Özellik üretim: `photo-1565043666747-69f6646db940` (üretim hattı)
- Galeri 1: `photo-1581091226825-a6a2a5aee158`
- Galeri 2: `photo-1581092918056-0c4c3acd3789`
- Galeri 3: `photo-1581092160562-40aa08e78837`

`srcset` / `width` ile boyutlanır. `alt` Türkçe ve açıklayıcı.

## Bileşenler

`src/components/`: `Header`, `Hero`, `Problem`, `Features`, `HowItWorks`, `Gallery`, `Pricing`, `FinalCta`, `Footer`.  
Paylaşılan CTA URL’leri tek sabit dosyadan (`src/lib/links.ts`).

## Hata / kalite

- Dış panel 404 olabilir; site yine de link verir, bu sitede fallback sayfa yok
- `astro check` ve `astro build` hatasız
- Mobil: header menüsü dar ekranda açılır/kapanır
- Maskot ve fotoğraflar layout’u bozmaz (max-width, object-fit)
