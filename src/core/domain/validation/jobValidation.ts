import { z } from 'zod';

const jobFieldEnum = z.enum([
  "Admin & HR",
  "Marketing & Sales",
  "Operations & Logistics",
  "Finance & Accounting",
  "IT & Technology",
  "Design & Creative",
  "Media & Communications",
  "Engineering",
  "Healthcare",
  "Education & Training",
  "Retail & Customer Service",
  "Legal",
  "Government & NGO",
  "Manufacturing & Industrial",
  "Real Estate & Construction",
  "Transportation & Aviation",
  "Food & Hospitality (F&B)",
  "Research & Science",
  "Environment & Energy",
  "Insurance & Digital Finance",
  "Security & Safety (HSE/K3)",
  "Agriculture & Marine",
  "Arts, Culture & Entertainment",
  "Psychology & Counseling"
]);

const jobTypeEnum = z.enum(["internship", "full_time", "part_time", "contract", "freelance"]);

export const createJobSchema = z.object({
  title: z.string()
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must not exceed 100 characters'),
  job_field: jobFieldEnum,
  job_type: jobTypeEnum,
  description: z.string()
    .min(50, 'Description must be at least 50 characters')
    .max(5000, 'Description must not exceed 5000 characters'),
  location: z.string()
    .min(2, 'Location must be at least 2 characters')
    .max(200, 'Location must not exceed 200 characters'),
  top_k: z.number()
    .int('Top K must be an integer')
    .min(1, 'Top K must be at least 1')
    .max(100, 'Top K must not exceed 100'),
  status: z.enum(['open', 'closed']),
});

export type CreateJobFormData = z.infer<typeof createJobSchema>;
