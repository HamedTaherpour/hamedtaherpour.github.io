import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Two collections, one per language. Files pair by filename:
 *   src/content/posts/hello.md  ⇄  src/content/posts-fa/hello.md (mock Persian route content)
 * Paired files get a language switcher link; unpaired ones do not.
 */
const postSchema = ({ defaultLang }: { defaultLang?: 'en' | 'fa' } = {}) =>
  z.object({
    title: z.string(),
    description: z.string().default(''),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    categories: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** show the sticky table of contents on wide screens (on by default) */
    /** optional cover image, shown on the list and at the top of the article */
    cover: z.string().optional(),
    /** pin to the top of the archive; lower numbers come first */
    pinned: z.number().optional(),
    coverAlt: z.string().optional(),
    toc: z.boolean().default(true),
    lang: z.enum(['en', 'fa']).default(defaultLang ?? 'en'),
  });

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: postSchema({ defaultLang: 'en' }),
});

const postsFa = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts-fa' }),
  schema: postSchema({ defaultLang: 'fa' }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
  }),
});

export const collections = { posts, postsFa, pages };
