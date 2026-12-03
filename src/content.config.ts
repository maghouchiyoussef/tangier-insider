import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Long-form guides live in src/content/guides/*.md.
// `draft: true` keeps a guide off the live site until it has been reviewed.
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date(),
    draft: z.boolean().default(true),
    // Card and banner image (file name in public/images, without extension).
    image: z.string().optional(),
  }),
});

// Translations. `en` is the id of the English guide each file translates.
const translated = (folder: string) => defineCollection({
  loader: glob({ pattern: '**/*.md', base: `./src/content/${folder}` }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date(),
    draft: z.boolean().default(true),
    en: z.string(),
  }),
});

export const collections = {
  guides,
  guidesEs: translated('guides-es'),
  guidesFr: translated('guides-fr'),
  guidesPt: translated('guides-pt'),
};
