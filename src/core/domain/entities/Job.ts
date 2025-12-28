export interface Job {
  id: string;
  company_id: string;
  recruiter_id: string;
  title: string;
  description: string;
  top_k: number;
  status: 'open' | 'closed';
  closed_at: string | null;
  created_at: string;
}

export interface CreateJobDTO {
  title: string;
  description: string;
  top_k?: number;
  status?: 'open' | 'closed';
}

export interface UpdateJobDTO {
  title?: string;
  description?: string;
  top_k?: number;
  status?: 'open' | 'closed';
}
