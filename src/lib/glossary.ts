import { getCollection } from "astro:content";
import type { CollectionEntry } from "astro:content";

export type Term = CollectionEntry<"sozluk">;

export async function getTerms(): Promise<Term[]> {
  const terms = await getCollection("sozluk");
  return terms.sort((a, b) => a.data.title.localeCompare(b.data.title, "tr"));
}

export const termPath = (id: string) => `/sozluk/${id}`;
