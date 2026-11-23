import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const categories = ['개발일지', '작업 기록'] as const;

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(categories),
    summary: z.string(),
    author: z.string().optional(),
    /** 그날 쌓인 연구 기록 건수(숫자 하나만). 자세한 집계는 비공개 저장소에만 있어요 */
    researchEvents: z.number().int().min(0).optional(),
    /** 커밋이 없는 날 */
    quiet: z.boolean().optional(),
  }),
});

export const collections = { blog };
