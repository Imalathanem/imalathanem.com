import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPublishedPosts } from "../lib/blog";
import { DEFAULT_DESCRIPTION, SITE_NAME } from "../lib/site";

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  const site = context.site;
  if (!site) {
    throw new Error("site URL astro.config.mjs içinde tanımlı olmalı");
  }

  return rss({
    title: `${SITE_NAME} Blog`,
    description: DEFAULT_DESCRIPTION,
    site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}`,
    })),
    customData: `<language>tr</language>`,
  });
}
