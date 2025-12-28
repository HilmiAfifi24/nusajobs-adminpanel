export interface Job {
  id: string;
  company_id: string;
  recruiter_id: string;
  title: string;
  description: string;
  top_k: number;
  status: 'open' | 'closed' | 'draft';
  closed_at?: string;
  created_at: string;
  // Joined data (will be fetched separately if needed)
  company_name?: string;
  recruiter_name?: string;
}

export interface PaginatedJobs {
  data: Job[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
