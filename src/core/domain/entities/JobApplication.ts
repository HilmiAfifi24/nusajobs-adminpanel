export type ApplicationStatus = 'applied' | 'screened' | 'shortlisted' | 'rejected';

export interface JobApplication {
  id: string;
  job_id: string;
  candidate_id: string;
  cv_id: string;
  status: ApplicationStatus;
  applied_at: string;
}

export interface Candidate {
  user_id: string;
  full_name: string;
  email: string;
  phone: string | null;
  date_of_birth: string | null;
  location: string | null;
  linkedin_url: string | null;
  github_url: string | null;
  portfolio_url: string | null;
  bio: string | null;
  created_at: string;
}

export interface CandidateCV {
  id: string;
  candidate_id: string;
  file_path: string;
  original_filename: string;
  file_size: number;
  uploaded_at: string;
  is_primary: boolean;
}

export interface JobData {
  id: string;
  company_id: string;
  recruiter_id: string;
  title: string;
  job_field: string;
  job_type: string;
  description: string;
  location: string;
  top_k: number;
  status: string;
  created_at: string;
}

export interface JobApplicationDetail extends JobApplication {
  job_data: JobData;
  candidate_data: Candidate;
  cv_data: CandidateCV;
}

export interface AIScreeningCandidate {
  job_application_id: string;
  candidate_id: string;
  score: number;
  ranking: number;
  match_reasons: string[];
}

export interface AIScreeningResult {
  job_id: string;
  screenings: AIScreeningCandidate[];
}

export interface UpdateApplicationStatusDTO {
  status: ApplicationStatus;
}

export interface PaginatedApplications {
  data: JobApplication[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
