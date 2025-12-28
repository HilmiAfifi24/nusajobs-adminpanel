export interface RecruiterDetails {
  id: string;
  userId: string;
  email: string;
  name: string;
  isActive: boolean;
  isEmailVerified: boolean;
  company: {
    id: string;
    name: string;
    industry?: string;
    location?: string;
  };
  permissions: RecruiterPermissions;
  createdAt: string;
  lastLogin?: string;
  jobsPosted: number;
  activeJobs: number;
}

export interface RecruiterPermissions {
  canPostJobs: boolean;
  canEditJobs: boolean;
  canDeleteJobs: boolean;
  canViewApplications: boolean;
  canRespondToApplications: boolean;
  canAccessAnalytics: boolean;
}

export interface UpdatePermissionsDTO {
  permissions: RecruiterPermissions;
}

export interface DeactivateRecruiterDTO {
  reason?: string;
}

export interface DeactivateRecruiterResponse {
  success: boolean;
  message: string;
}
