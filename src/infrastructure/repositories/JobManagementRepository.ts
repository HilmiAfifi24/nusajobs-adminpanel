import { Job, PaginatedJobs } from '../../core/domain/entities/JobManagement';
import axios from 'axios';

const PYTHON_API_URL = process.env.NEXT_PUBLIC_PYTHON_API_URL || 'http://localhost:8000';

export class JobManagementRepository {
  // Note: Python backend requires company_id, so we'll fetch all companies and their jobs
  async getAllJobs(page: number, limit: number): Promise<PaginatedJobs> {
    try {
      const token = localStorage.getItem('accessToken');
      
      if (!token) {
        throw new Error('No authentication token found. Please login first.');
      }

      // First, get all companies
      const companiesResponse = await axios.get<any[]>(`${PYTHON_API_URL}/companies/`, {
        params: { skip: 0, limit: 1000 },
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const companies = companiesResponse.data;
      
      // Then fetch jobs for each company using the correct endpoint
      const allJobsPromises = companies.map(async (company) => {
        try {
          const jobsResponse = await axios.get<{ company: any; jobs: Job[] }>(`${PYTHON_API_URL}/jobs/company`, {
            params: { company_id: company.id, skip: 0, limit: 1000 },
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          });
          
          console.log(`Fetched jobs for company ${company.name}:`, jobsResponse.data);
          
          // Extract jobs from response and add company name
          const jobs = jobsResponse.data.jobs || [];
          return jobs.map(job => ({
            ...job,
            company_name: company.name,
          }));
        } catch (error: any) {
          // If company has no jobs (404) or error, return empty array
          if (error.response?.status === 404) {
            console.log(`No jobs found for company ${company.name}`);
          } else {
            console.error(`Error fetching jobs for company ${company.name}:`, error);
          }
          return [];
        }
      });

      const jobsArrays = await Promise.all(allJobsPromises);
      const allJobs = jobsArrays.flat();

      // Apply pagination
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedJobs = allJobs.slice(startIndex, endIndex);

      return {
        data: paginatedJobs,
        total: allJobs.length,
        page: page,
        limit: limit,
        totalPages: Math.ceil(allJobs.length / limit),
      };
    } catch (error: any) {
      console.error('Error fetching jobs:', error);
      
      let errorMessage = 'Failed to fetch jobs';
      
      if (error.response?.status === 401) {
        errorMessage = 'Authentication failed. Please login again.';
      } else if (error.response?.status === 403) {
        errorMessage = 'You do not have permission to access jobs.';
      } else if (error.response?.data?.detail) {
        errorMessage = error.response.data.detail;
      } else if (error.code === 'ERR_NETWORK') {
        errorMessage = 'Cannot connect to Python backend. Please ensure it is running on port 8000.';
      } else if (error.message) {
        errorMessage = error.message;
      }

      throw new Error(errorMessage);
    }
  }

  async getJobById(id: string): Promise<Job> {
    try {
      const token = localStorage.getItem('accessToken');
      
      if (!token) {
        throw new Error('No authentication token found. Please login first.');
      }

      const response = await axios.get<{ job: Job; company: any }>(`${PYTHON_API_URL}/jobs/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      console.log('Get job by ID response:', response.data);
      // Extract job from response (Python returns {job, company} structure)
      const jobData = response.data.job || response.data;
      // Add company_name if available
      if (response.data.company) {
        jobData.company_name = response.data.company.name;
      }
      return jobData;
    } catch (error: any) {
      console.error('Error fetching job:', error);
      throw new Error(error.response?.data?.detail || 'Failed to fetch job details');
    }
  }

  async updateJobStatus(id: string, status: 'open' | 'closed' | 'draft'): Promise<Job> {
    try {
      const token = localStorage.getItem('accessToken');
      
      if (!token) {
        throw new Error('No authentication token found. Please login first.');
      }

      const response = await axios.put<Job>(`${PYTHON_API_URL}/jobs/${id}`, 
        { status },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data;
    } catch (error: any) {
      console.error('Error updating job status:', error);
      throw new Error(error.response?.data?.detail || 'Failed to update job status');
    }
  }

  async deleteJob(id: string): Promise<void> {
    try {
      const token = localStorage.getItem('accessToken');
      
      if (!token) {
        throw new Error('No authentication token found. Please login first.');
      }

      await axios.delete(`${PYTHON_API_URL}/jobs/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
    } catch (error: any) {
      console.error('Error deleting job:', error);
      throw new Error(error.response?.data?.detail || 'Failed to delete job');
    }
  }
}
