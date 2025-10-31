import { z } from 'zod';

export const createCourseSchema = z.object({
  name: z.string().min(3, 'Course name must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters').optional(),
  price: z.number().min(0, 'Price must be a positive number'),
  level: z.enum(['Beginner', 'Intermediate', 'Advanced']).optional(),
  category: z.string().optional(),
  language: z.string().optional(),
});

export const updateCourseSchema = createCourseSchema.partial();

export const createChapterSchema = z.object({
  name: z.string().min(3, 'Chapter name must be at least 3 characters'),
  description: z.string().optional(),
  videoUrl: z.string().url('Must be a valid URL').optional(),
  duration: z.coerce.number().min(0).optional(),
  isFree: z.boolean().default(false),
});

export const updateChapterSchema = createChapterSchema.partial();

export type CreateCourseInput = z.infer<typeof createCourseSchema>;
export type UpdateCourseInput = z.infer<typeof updateCourseSchema>;
export type CreateChapterInput = z.infer<typeof createChapterSchema>;
export type UpdateChapterInput = z.infer<typeof updateChapterSchema>;