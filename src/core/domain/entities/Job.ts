export type JobField = 
  | "Admin & HR"
  | "Marketing & Sales"
  | "Operations & Logistics"
  | "Finance & Accounting"
  | "IT & Technology"
  | "Design & Creative"
  | "Media & Communications"
  | "Engineering"
  | "Healthcare"
  | "Education & Training"
  | "Retail & Customer Service"
  | "Legal"
  | "Government & NGO"
  | "Manufacturing & Industrial"
  | "Real Estate & Construction"
  | "Transportation & Aviation"
  | "Food & Hospitality (F&B)"
  | "Research & Science"
  | "Environment & Energy"
  | "Insurance & Digital Finance"
  | "Security & Safety (HSE/K3)"
  | "Agriculture & Marine"
  | "Arts, Culture & Entertainment"
  | "Psychology & Counseling";

export type JobType = "internship" | "full_time" | "part_time" | "contract" | "freelance";

export interface Job {
  id: string;
  company_id: string;
  recruiter_id: string;
  title: string;
  job_field: string;
  job_type: string;
  description: string;
  location: string;
  top_k: number;
  status: 'open' | 'closed';
  closed_at: string | null;
  created_at: string;
  company?: {
    id: string;
    name: string;
    description: string;
    industry: string;
    location_city: string;
    location_province: string | null;
    location_country: string;
    website_url: string;
    logo_url: string;
    verification_status: string;
    created_at: string;
    updated_at: string;
  };
}

export interface CreateJobDTO {
  title: string;
  job_field: JobField;
  job_type: JobType;
  description: string;
  location: string;
  top_k?: number;
  status?: 'open' | 'closed';
}

export interface UpdateJobDTO {
  title?: string;
  job_field?: JobField;
  job_type?: JobType;
  description?: string;
  location?: string;
  top_k?: number;
  status?: 'open' | 'closed';
}
