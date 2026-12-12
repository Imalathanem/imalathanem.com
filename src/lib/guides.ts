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
  return guides.sort((a, b) => a.data.title.localeCompare(b.data.title, "tr"));
}
