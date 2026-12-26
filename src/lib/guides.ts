import { getCollection } from "astro:content";
import type { CollectionEntry } from "astro:content";

export type GuideSection = "rehber" | "sektor";
export type Guide = CollectionEntry<"rehber"> | CollectionEntry<"sektor">;

export const SECTIONS: Record<GuideSection, { label: string; plural: string }> = {
  rehber: { label: "Rehber", plural: "Rehberler" },
  sektor: { label: "Sektör", plural: "Sektörler" },
};

export const guidePath = (section: GuideSection, id: string) => `/${section}/${id}`;

export async function getGuides(section: GuideSection): Promise<Guide[]> {
  const guides: Guide[] = await getCollection(section);
  // Mermer öncelikli sektör: listelerde hep başta.
  const first = (guide: Guide) => Number(guide.id === "mermer-granit" || guide.data.sector === "mermer-granit");
  return guides.sort((a, b) => first(b) - first(a) || a.data.title.localeCompare(b.data.title, "tr"));
}
