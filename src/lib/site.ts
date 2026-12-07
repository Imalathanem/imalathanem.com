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

export const DEFAULT_OG_IMAGE = unsplashOg("photo-1504328345606-18bbc8c9d7d1");
export const DEFAULT_OG_ALT = "Atölye tezgahı ve üretim aletleri";

export function jsonLdScript(
  data: Record<string, unknown> | Record<string, unknown>[],
): string {
  return JSON.stringify(data);
}
