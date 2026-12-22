// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import { loadEnv } from "vite";

const env = loadEnv(process.env.NODE_ENV ?? "development", process.cwd(), "");
const siteUrl = (env.PUBLIC_SITE_URL || "https://imalathanem.com").replace(
  /\/+$/,
  "",
);

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  trailingSlash: "never",
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("rss.xml") && !page.includes("/odeme/"),
      serialize(item) {
        const url = item.url.replace(/\/$/, "");
        if (url === siteUrl) {
          item.priority = 1;
        } else if (url === `${siteUrl}/blog`) {
          item.priority = 0.8;
        } else if (url.includes("/blog/")) {
          item.priority = 0.7;
        }
        return item;
      },
    }),
  ],
});
