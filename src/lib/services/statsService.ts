import axios from 'axios';

const ADMIN_API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
const PYTHON_API_URL = process.env.NEXT_PUBLIC_PYTHON_API_URL || 'http://localhost:8000';

export interface AdminStats {
  totalCompanies: number;
  activeRecruiters: number;
  jobPostings: number;
  hasCompany: boolean;
  errorMessage?: string;
}

export async function getAdminStats(userCompanyId?: string): Promise<AdminStats> {
  const token = localStorage.getItem('accessToken');
  if (!token) {
    throw new Error('No authentication token found');
  }

  // If admin doesn't have company_id, return zero stats with message
  if (!userCompanyId) {
    return {
      totalCompanies: 0,
      activeRecruiters: 0,
      jobPostings: 0,
      hasCompany: false,
      errorMessage: 'no_company',
    };
  }

  const headers = { Authorization: `Bearer ${token}` };

  try {
    // Fetch companies
    const companiesResponse = await axios.get(`${PYTHON_API_URL}/companies/`, {
      params: { skip: 0, limit: 10000 },
      headers,
    });

    // Fetch jobs
    const jobsResponse = await axios.get(`${PYTHON_API_URL}/jobs/`, {
      params: { skip: 0, limit: 10000 },
      headers,
    });

    // Fetch recruiters
    const recruitersResponse = await axios.get(`${ADMIN_API_URL}/admin/recruiters`, {
      params: { page: 1, limit: 10000 },
      headers,
    });

    // Filter data by user's company_id
    const companies = companiesResponse.data.filter((company: any) => company.id === userCompanyId);
    const jobs = jobsResponse.data.filter((job: any) => job.company_id === userCompanyId);
    const recruiters = (recruitersResponse.data.data || []).filter((recruiter: any) => recruiter.companyId === userCompanyId);

    const totalCompanies = companies.length;
    const jobPostings = jobs.length;
    const activeRecruiters = recruiters.filter((recruiter: any) => recruiter.isActive === true).length;

    return {
      totalCompanies,
      activeRecruiters,
      jobPostings,
      hasCompany: true,
    };
  } catch (error: any) {
    console.error('Error fetching admin stats:', error);
    
    // If error related to company not found, return zero stats
    if (error.response?.data?.message?.includes('company not found') || 
        error.response?.data?.message?.includes('Admin company not found')) {
      return {
        totalCompanies: 0,
        activeRecruiters: 0,
        jobPostings: 0,
        hasCompany: false,
        errorMessage: 'no_company',
      };
    }
    
    throw new Error('Failed to fetch dashboard statistics');
  }
}
