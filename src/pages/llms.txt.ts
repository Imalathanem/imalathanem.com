import type { APIRoute } from "astro";
import { getPublishedPosts } from "../lib/blog";
import { FAQS } from "../lib/faq";
import { plans } from "../lib/plans";
import { DEFAULT_DESCRIPTION, SITE_NAME, absoluteUrl } from "../lib/site";

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();

  const planLines = plans.map(
    (plan) =>
      `- ${plan.name} (${plan.who}): ${
        plan.amount === null ? "fiyat için iletişime geçin" : `${plan.amount} TL/ay`
      }. ${plan.items.join(", ")}.`,
  );

  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${DEFAULT_DESCRIPTION}`,
    "",
    `${SITE_NAME}, Türkiye'deki küçük ve orta ölçekli atölye ve imalathaneler için geliştirilmiş Türkçe bulut tabanlı üretim yönetim yazılımıdır. İş emri girişi, üretime gönderme, sevkiyat ve iş tamamlama adımlarını tek panelde, web ve mobil uygulamadan takip etmeyi sağlar.`,
    "",
    "## Paketler",
    "",
    ...planLines,
    "",
    "## Sık sorulanlar",
    "",
    ...FAQS.flatMap((item) => [`### ${item.question}`, "", item.answer, ""]),
    "## Blog",
    "",
    ...posts.map(
      (post) => `- [${post.data.title}](${absoluteUrl(`/blog/${post.id}`)}): ${post.data.description}`,
    ),
    "",
    "## Bağlantılar",
    "",
    `- [Ana sayfa](${absoluteUrl("/")})`,
    `- [Blog](${absoluteUrl("/blog")})`,
    `- [RSS](${absoluteUrl("/rss.xml")})`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
