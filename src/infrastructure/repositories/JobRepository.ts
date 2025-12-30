import { IJobRepository } from '@/src/core/domain/repositories/IJobRepository';
import { Job, CreateJobDTO, UpdateJobDTO } from '@/src/core/domain/entities/Job';
import axios, { AxiosInstance } from 'axios';

export class JobRepository implements IJobRepository {
  private readonly baseUrl = process.env.NEXT_PUBLIC_PYTHON_API_URL || 'http://localhost:8000';

  private createPythonClient(): AxiosInstance {
    const client = axios.create({
      baseURL: this.baseUrl,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000, // Increase to 30 seconds
    });

    // Add interceptor to include auth token
    client.interceptors.request.use(
      (config) => {
        if (typeof window !== 'undefined') {
          const token = localStorage.getItem('accessToken');
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    return client;
  }

  async getJobsByCompany(companyId: string, skip: number = 0, limit: number = 10): Promise<Job[]> {
    const client = this.createPythonClient();
    try {
      // Build params - only include company_id if provided
      const params: Record<string, any> = { skip, limit };
      if (companyId && companyId.trim() !== '') {
        params.company_id = companyId;
      }
      
      console.log(`Fetching jobs from: ${this.baseUrl}/jobs/`, params);
      const response = await client.get<Job[]>('/jobs/', { params });
      return response.data;
    } catch (error: any) {
      console.error('JobRepository.getJobsByCompany error:', error.response?.data || error.message);
      if (error.code === 'ECONNABORTED') {
        throw new Error('Request timeout - Python backend not responding');
      }
      throw new Error(
        error.response?.data?.detail || 'Failed to fetch jobs'
      );
    }
  }

  async getJobById(jobId: string): Promise<Job> {
    const client = this.createPythonClient();
    try {
      const response = await client.get<Job>(`/jobs/${jobId}`);
      return response.data;
    } catch (error: any) {
      console.error('JobRepository.getJobById error:', error.response?.data || error.message);
      throw new Error(
        error.response?.data?.detail || 'Failed to fetch job'
      );
    }
  }

  async createJob(job: CreateJobDTO): Promise<Job> {
    const client = this.createPythonClient();
    try {
      console.log('JobRepository.createJob - Target URL:', `${this.baseUrl}/jobs/`);
      console.log('JobRepository.createJob - Request data:', job);
      console.log('JobRepository.createJob - Token:', localStorage.getItem('accessToken') ? 'Present' : 'Missing');
      
      const response = await client.post<Job>('/jobs/', job);
      console.log('JobRepository.createJob - Response:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('JobRepository.createJob - Full error:', error);
      console.error('JobRepository.createJob - Error code:', error.code);
      console.error('JobRepository.createJob - Error response:', error.response?.data);
      
      if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
        throw new Error('Request timeout - Python backend not responding. Please check if the backend is running on port 8000.');
      }
      
      if (error.code === 'ERR_NETWORK') {
        throw new Error('Network error - Cannot connect to Python backend. Please check if it\'s running.');
      }
      
      const errorMessage = error.response?.data?.detail || error.message || 'Failed to create job';
      throw new Error(errorMessage);
    }
  }

  async updateJob(jobId: string, job: UpdateJobDTO): Promise<Job> {
    const client = this.createPythonClient();
    try {
      const response = await client.put<Job>(`/jobs/${jobId}`, job);
      return response.data;
    } catch (error: any) {
      console.error('JobRepository.updateJob error:', error.response?.data || error.message);
      throw new Error(
        error.response?.data?.detail || 'Failed to update job'
      );
    }
  }

  async deleteJob(jobId: string): Promise<void> {
    const client = this.createPythonClient();
    try {
      await client.delete(`/jobs/${jobId}`);
    } catch (error: any) {
      console.error('JobRepository.deleteJob error:', error.response?.data || error.message);
      throw new Error(
        error.response?.data?.detail || 'Failed to delete job'
      );
    }
  }

  async searchJobs(query: string, topK: number = 5): Promise<Job[]> {
    const client = this.createPythonClient();
    try {
      const response = await client.post<Job[]>('/jobs/search', null, {
        params: { query, top_k: topK }
      });
      return response.data;
    } catch (error: any) {
      console.error('JobRepository.searchJobs error:', error.response?.data || error.message);
      throw new Error(
        error.response?.data?.detail || 'Failed to search jobs'
      );
    }
  }
}
