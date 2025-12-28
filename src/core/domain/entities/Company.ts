// Domain entity for Company
export interface Company {
  id: string;
  name: string;
}

// DTO for creating a new recruiter
export interface CreateRecruiterDTO {
  email: string;
  name: string;
  companyId: string;
}

// Response from creating a recruiter
export interface CreateRecruiterResponse {
  userId: string;
  email: string;
  name: string;
  companyId: string;
  companyName: string;
  tempPassword: string;
  message: string;
}
