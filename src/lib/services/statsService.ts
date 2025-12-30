import axios from 'axios';

const ADMIN_API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
const PYTHON_API_URL = process.env.NEXT_PUBLIC_PYTHON_API_URL || 'http://localhost:8000';

export interface AdminStats {
  totalCompanies: number;
  activeRecruiters: number;
  jobPostings: number;
}

export async function getAdminStats(userCompanyId?: string): Promise<AdminStats> {
  const token = localStorage.getItem('accessToken');
  if (!token) {
    throw new Error('No authentication token found');
  }

  const headers = { Authorization: `Bearer ${token}` };

  try {
    // Fetch companies with a large limit to get all
    const companiesResponse = await axios.get(`${PYTHON_API_URL}/companies/`, {
      params: { skip: 0, limit: 10000 },
      headers,
    });

    // Fetch jobs with a large limit to get all
    const jobsResponse = await axios.get(`${PYTHON_API_URL}/jobs/`, {
      params: { skip: 0, limit: 10000 },
      headers,
    });

    // Fetch recruiters with a large limit to get all (using Node.js backend endpoint)
    const recruitersResponse = await axios.get(`${ADMIN_API_URL}/admin/recruiters`, {
      params: { page: 1, limit: 10000 },
      headers,
    });

    // If user has company_id, filter data by that company
    let companies = companiesResponse.data;
    let jobs = jobsResponse.data;
    let recruiters = recruitersResponse.data.data || []; // Extract data array from response

    if (userCompanyId) {
      // Filter companies to only the user's company
      companies = companies.filter((company: any) => company.id === userCompanyId);
      
      // Filter jobs to only jobs from the user's company
      jobs = jobs.filter((job: any) => job.company_id === userCompanyId);

      // Filter recruiters to only recruiters from the user's company
      recruiters = recruiters.filter((recruiter: any) => recruiter.companyId === userCompanyId);
    }

    const totalCompanies = companies.length;
    const jobPostings = jobs.length;

    // Count only active recruiters
    const activeRecruiters = recruiters.filter((recruiter: any) => recruiter.isActive === true).length;

    return {
      totalCompanies,
      activeRecruiters,
      jobPostings,
    };
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    throw new Error('Failed to fetch dashboard statistics');
  }
}
