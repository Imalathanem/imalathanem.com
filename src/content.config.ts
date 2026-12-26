import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { TEMPLATES } from "./lib/templates";
import { TOOLS } from "./lib/tools";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    image: z.string(),
    imageAlt: z.string(),
  }),
});

const toolSlugs = TOOLS.map((tool) => tool.slug) as [string, ...string[]];

const sozluk = defineCollection({
  loader: glob({ base: "./src/content/sozluk", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    /** Tek cümlelik tanım: liste, meta açıklama ve DefinedTerm için. */
    description: z.string(),
    updated: z.coerce.date(),
    related: z.array(z.string()).default([]),
    tools: z.array(z.enum(toolSlugs)).default([]),
  }),
});

const templateSlugs = TEMPLATES.map((template) => template.slug) as [string, ...string[]];

/** Rehber ve sektör sayfaları aynı şemayı paylaşır. */
const guideSchema = z.object({
  title: z.string(),
  description: z.string(),
  updated: z.coerce.date(),
  /** Mevzuat ve resmî bilgi içeren sayfalarda zorunlu olmalı; sayfa sonunda listelenir. */
  sources: z.array(z.object({ title: z.string(), url: z.url() })).default([]),
  tools: z.array(z.enum(toolSlugs)).default([]),
  templates: z.array(z.enum(templateSlugs)).default([]),
  terms: z.array(z.string()).default([]),
  /** Rehberin ait olduğu sektör sayfası: son düğme oraya gider, sektör sayfası da rehberi listeler. */
  sector: z.string().optional(),
});

const rehber = defineCollection({
  loader: glob({ base: "./src/content/rehber", pattern: "**/*.md" }),
  schema: guideSchema,
});

const sektor = defineCollection({
  loader: glob({ base: "./src/content/sektor", pattern: "**/*.md" }),
  schema: guideSchema,
});

export const collections = { blog, sozluk, rehber, sektor };
