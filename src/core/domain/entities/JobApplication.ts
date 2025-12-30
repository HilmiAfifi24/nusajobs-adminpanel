export type ApplicationStatus = 'applied' | 'screened' | 'shortlisted' | 'rejected';

export interface JobApplication {
  id: string;
  job_id: string;
  candidate_id: string;
  cv_id: string;
  status: ApplicationStatus;
  applied_at: string;
  candidate?: {
    user_id: string;
    full_name: string;
    phone: string;
    birth_date: string;
    gender: string;
    location: string;
    image_url: string;
    created_at: string;
    updated_at: string;
  };
  candidate_cv?: {
    id: string;
    candidate_id: string;
    file_url: string;
    ocr_text: string;
    llm_summary: string;
    created_at: string;
  };
}

export interface Candidate {
  user_id: string;
  full_name: string;
  phone: string;
  birth_date: string;
  gender: string;
  location: string;
  image_url: string;
  created_at: string;
  updated_at: string;
}

export interface CandidateCV {
  id: string;
  candidate_id: string;
  file_url: string;
  ocr_text: string;
  llm_summary: string;
  created_at: string;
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

export interface JobApplicationDetail {
  job: JobData;
  candidate: Candidate;
  candidate_cv: CandidateCV;
  job_application: JobApplication;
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
