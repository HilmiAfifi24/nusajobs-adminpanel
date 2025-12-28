import { z } from 'zod';

export const createJobSchema = z.object({
  title: z.string()
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must not exceed 100 characters'),
  description: z.string()
    .min(50, 'Description must be at least 50 characters')
    .max(5000, 'Description must not exceed 5000 characters'),
  top_k: z.number()
    .int('Top K must be an integer')
    .min(1, 'Top K must be at least 1')
    .max(100, 'Top K must not exceed 100'),
  status: z.enum(['open', 'closed']),
});

export type CreateJobFormData = z.infer<typeof createJobSchema>;
