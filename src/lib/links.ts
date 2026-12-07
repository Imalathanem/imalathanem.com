function trimTrailingSlash(url: string): string {
  return url.replace(/\/+$/, "");
}

function publicUrl(value: string | undefined, fallback: string): string {
  return trimTrailingSlash(value?.trim() || fallback);
}

/** Satıcı paneli kök URL (örn. https://panel.imalathanem.com) */
export const PANEL_URL = publicUrl(
  import.meta.env.PUBLIC_PANEL_URL,
  import.meta.env.DEV ? "http://localhost:5173" : "https://panel.imalathanem.com",
);

/** Backend API kök URL (örn. https://api.imalathanem.com) */
export const API_URL = publicUrl(
  import.meta.env.PUBLIC_API_URL,
  import.meta.env.DEV ? "http://localhost:3000" : "https://api.imalathanem.com",
);

export const PANEL_LOGIN = `${PANEL_URL}/giris`;
export const PANEL_SIGNUP = `${PANEL_URL}/kayit`;

/** Mock / görsel etiketlerde kullanılacak panel host */
export const PANEL_HOST = new URL(PANEL_URL).host;
