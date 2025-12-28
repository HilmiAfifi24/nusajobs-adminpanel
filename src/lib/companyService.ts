import { axiosClient } from '@/src/infrastructure/http/axiosClient';

interface UserResponse {
  data?: {
    company_id?: string;
  };
  company_id?: string;
}

interface RecruiterResponse {
  data?: {
    companyId?: string;
  };
  companyId?: string;
}

export const fetchUserCompanyId = async (): Promise<string | null> => {
  try {
    // Try to get from current user endpoint
    const response = await axiosClient.get<UserResponse>('/auth/me');
    return response.data?.data?.company_id || response.data?.company_id || null;
  } catch (error) {
    console.error('Failed to fetch company_id:', error);
    return null;
  }
};


export const fetchRecruiterCompanyId = async (): Promise<string | null> => {
  try {
    const response = await axiosClient.get<RecruiterResponse>('/recruiters/me');
    return response.data?.data?.companyId || response.data?.companyId || null;
  } catch (error) {
    console.error('Failed to fetch recruiter company_id:', error);
    return null;
  }
};
