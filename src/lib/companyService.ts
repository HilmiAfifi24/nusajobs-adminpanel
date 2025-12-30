import axios from 'axios';

interface CompanyResponse {
  id: string;
  name?: string;
}

interface JobResponse {
  id: string;
  company_id: string;
  recruiter_id: string;
  title: string;
}

interface TokenPayload {
  userId: string;
  email?: string;
  role?: string;
}

const PYTHON_API_URL = process.env.NEXT_PUBLIC_PYTHON_API_URL || 'http://localhost:8000';

// Decode JWT token without verification (just to read payload)
const decodeJwt = (token: string): TokenPayload | null => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
};

// Get userId from JWT token
export const getUserIdFromToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  const token = localStorage.getItem('accessToken');
  if (!token) return null;
  const payload = decodeJwt(token);
  return payload?.userId || null;
};

export const fetchUserCompanyId = async (): Promise<string | null> => {
  try {
    const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
    if (!token) {
      console.log('No access token found');
      return null;
    }

    // First try /companies/me for admin users
    try {
      const companyResponse = await axios.get<CompanyResponse>(`${PYTHON_API_URL}/companies/me`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      console.log('Company response from /companies/me:', companyResponse.data);
      if (companyResponse.data?.id) {
        return companyResponse.data.id;
      }
    } catch (companyError: any) {
      console.log('/companies/me failed (might be recruiter, not admin):', companyError.response?.status);
    }

    // Fallback for recruiters: Get all jobs and find the one belonging to this recruiter
    const userId = getUserIdFromToken();
    if (!userId) {
      console.log('Could not get userId from token');
      return null;
    }

    try {
      // Fetch jobs and find the ones that belong to this recruiter
      const jobsResponse = await axios.get<JobResponse[]>(`${PYTHON_API_URL}/jobs/`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        params: { skip: 0, limit: 100 }
      });
      
      if (jobsResponse.data && jobsResponse.data.length > 0) {
        // Find a job that belongs to this recruiter (recruiter_id matches userId)
        const myJob = jobsResponse.data.find(job => job.recruiter_id === userId);
        if (myJob) {
          console.log('Found job belonging to this recruiter, company_id:', myJob.company_id);
          return myJob.company_id;
        }
        console.log('No jobs found for this recruiter (userId:', userId, ')');
      }
    } catch (jobsError) {
      console.log('Failed to get company_id from jobs:', jobsError);
    }

    return null;
  } catch (error) {
    console.error('Failed to fetch company_id:', error);
    return null;
  }
};

export const fetchRecruiterCompanyId = async (): Promise<string | null> => {
  return fetchUserCompanyId();
};
