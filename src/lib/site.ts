function trimTrailingSlash(url: string): string {
  return url.replace(/\/+$/, "");
}

export const SITE_URL = trimTrailingSlash(
  (import.meta.env.PUBLIC_SITE_URL as string | undefined)?.trim() ||
    "https://imalathanem.com",
);

export const SITE_NAME = "İmalathanem";
export const SITE_LOCALE = "tr_TR";

export const DEFAULT_TITLE =
  "Atölye ve İmalathane Yönetim Yazılımı | İmalathanem";
export const DEFAULT_DESCRIPTION =
  "Küçük atölye ve imalathaneler için iş emri, üretim, sevkiyat ve iş tamamlama yazılımı. Defteri kapat, tek panelde yönet.";

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, SITE_URL).toString();
}

export function unsplashOg(photoId: string): string {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1200&h=630&q=80`;
}

export const DEFAULT_OG_IMAGE = absoluteUrl("/og.png");
export const DEFAULT_OG_ALT = "İmalathanem: Ustalık sizde, takibi bizde. Atölye ve imalathane yönetim yazılımı";

export const SITE_LOGO = absoluteUrl("/icon-512.png");
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** Tüm sayfalarda aynı kurumu işaret eden yayıncı/yazar düğümü. */
export const ORGANIZATION_REF = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: SITE_LOGO, width: 512, height: 512 },
};

export function jsonLdScript(
  data: Record<string, unknown> | Record<string, unknown>[],
): string {
  return JSON.stringify(data);
}
