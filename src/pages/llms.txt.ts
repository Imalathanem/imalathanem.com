import type { APIRoute } from "astro";
import { getPublishedPosts } from "../lib/blog";
import { FAQS } from "../lib/faq";
import { plans } from "../lib/plans";
import { DEFAULT_DESCRIPTION, SITE_NAME, absoluteUrl } from "../lib/site";
import { getTerms, termPath } from "../lib/glossary";
import { getGuides, guidePath } from "../lib/guides";
import { TEMPLATES, templatePath } from "../lib/templates";
import { TOOLS, toolPath } from "../lib/tools";

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const terms = await getTerms();
  const guides = [...(await getGuides("rehber")), ...(await getGuides("sektor"))];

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
    `${SITE_NAME}, Türkiye'deki mermer ve granit atölyeleri başta olmak üzere küçük ve orta ölçekli imalathaneler için geliştirilmiş Türkçe bulut tabanlı iş takip programıdır. Mobilya, metal ve fason tekstil atölyelerine de uygundur. Ölçü, teklif, üretim, sevkiyat ve montaj adımlarını tek panelde, web ve mobil uygulamadan takip etmeyi sağlar.`,
    "",
    "## Paketler",
    "",
    ...planLines,
    "",
    "Kayıttan sonra 15 gün ücretsiz deneme vardır, kart bilgisi istenmez.",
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
    "## Ücretsiz hesaplama araçları",
    "",
    ...TOOLS.map((tool) => `- [${tool.title}](${absoluteUrl(toolPath(tool.slug))}): ${tool.description}`),
    "",
    "## Ücretsiz şablonlar (Excel ve PDF)",
    "",
    ...TEMPLATES.map((template) => `- [${template.title}](${absoluteUrl(templatePath(template.slug))}): ${template.description}`),
    "",
    "## Rehberler ve sektör sayfaları",
    "",
    ...guides.map((guide) => `- [${guide.data.title}](${absoluteUrl(guidePath(guide.collection, guide.id))}): ${guide.data.description}`),
    "",
    "## İmalat sözlüğü",
    "",
    ...terms.map((term) => `- [${term.data.title}](${absoluteUrl(termPath(term.id))}): ${term.data.description}`),
    "",
    "## Bağlantılar",
    "",
    `- [Ana sayfa](${absoluteUrl("/")})`,
    `- [Blog](${absoluteUrl("/blog")})`,
    `- [Araçlar](${absoluteUrl("/araclar")})`,
    `- [Sözlük](${absoluteUrl("/sozluk")})`,
    `- [Şablonlar](${absoluteUrl("/sablonlar")})`,
    `- [RSS](${absoluteUrl("/rss.xml")})`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
