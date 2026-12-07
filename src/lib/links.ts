function trimTrailingSlash(url: string): string {
  return url.replace(/\/+$/, "");
}

function requirePublicUrl(name: string, fallback: string): string {
  const value = import.meta.env[name] as string | undefined;
  return trimTrailingSlash(value?.trim() || fallback);
}

/** Satıcı paneli kök URL (örn. https://panel.imalathanem.com) */
export const PANEL_URL = requirePublicUrl(
  "PUBLIC_PANEL_URL",
  "http://localhost:5173",
);

/** Backend API kök URL (örn. https://api.imalathanem.com) */
export const API_URL = requirePublicUrl(
  "PUBLIC_API_URL",
  "http://localhost:3000",
);

export const PANEL_LOGIN = `${PANEL_URL}/giris`;
export const PANEL_SIGNUP = `${PANEL_URL}/kayit`;

/** Mock / görsel etiketlerde kullanılacak panel host */
export const PANEL_HOST = new URL(PANEL_URL).host;
