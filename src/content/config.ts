import {z, defineCollection} from 'astro:content';

const blog = defineCollection({
    schema: z.object({
        title: z.string(),
        description: z.string().max(200),
        date: z.date(),
        active: z.boolean(),
        author: z.string(),
        image: z.string(),
        category: z.string(),
    }),
});

export const collections = { blog }