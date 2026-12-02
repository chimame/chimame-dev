import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const liveries = defineCollection({
  loader: glob({ base: './src/content/liveries', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({
    character: z.string().trim().min(1),
    animeTitle: z.string().trim().min(1),
    carModel: z.string().trim().min(1),
    image: image(),
    alt: z.string().min(1),
    publishedAt: z.iso.date().optional(),
    sample: z.boolean().default(false),
    shareCode: z.string().trim().min(1).optional(),
    download: z.object({
      href: z.union([
        z.url({ protocol: /^https$/ }),
        z.string().regex(/^\/(?!\/)[^\s\\]*$/),
      ]),
      label: z.string().trim().min(1).default('ダウンロード'),
    }).optional(),
  }),
});

export const collections = { liveries };
