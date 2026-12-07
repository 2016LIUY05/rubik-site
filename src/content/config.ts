import { defineCollection, z } from 'astro:content';

// 比賽紀錄 / 心得（部落格文章）
const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.string().default('心得'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// 免費教學（影片）
const lessons = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // YouTube 影片 ID：網址 v= 後面的字串，例如 https://youtu.be/AbCdEf123 的 "AbCdEf123"
    youtube: z.string(),
    level: z.enum(['初階', '中階', '進階']).default('初階'),
    category: z.string().default('3x3'),
    // 大類：探索（各式方塊教學）或 速解（目標導向）
    track: z.enum(['探索', '速解']).default('探索'),
    // 速解用的目標，例如「1 分鐘內」「30 秒內」
    goal: z.string().optional(),
    duration: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, lessons };
