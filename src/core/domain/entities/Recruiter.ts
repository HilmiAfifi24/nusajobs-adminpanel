// Domain entity for Recruiter
export interface Recruiter {
  id: string;
  name: string;
  email: string;
  companyId: string;
  companyName: string;
  isActive: boolean;
}

// Pagination metadata
export interface PaginationMeta {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// Paginated response for recruiters
export interface PaginatedRecruiters {
  data: Recruiter[];
  meta: PaginationMeta;
}
