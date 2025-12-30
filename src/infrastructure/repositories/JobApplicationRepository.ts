import axios from 'axios';
import { 
  JobApplication, 
  JobApplicationDetail, 
  AIScreeningResult,
  UpdateApplicationStatusDTO,
  JobData,
  Candidate,
  CandidateCV
} from '../../core/domain/entities/JobApplication';
import { IJobApplicationRepository } from '../../core/domain/repositories/IJobApplicationRepository';

const PYTHON_API_URL = process.env.NEXT_PUBLIC_PYTHON_API_URL || 'http://localhost:8000';

export class JobApplicationRepository implements IJobApplicationRepository {
  private getAuthHeaders(): { Authorization: string } {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      throw new Error('No authentication token found. Please login first.');
    }
    return { Authorization: `Bearer ${token}` };
  }

  async getApplicationsForJob(
    jobId: string, 
    skip: number = 0, 
    limit: number = 10
  ): Promise<JobApplication[]> {
    try {
      const response = await axios.get<{ job: any; applications: JobApplication[] }>(
        `${PYTHON_API_URL}/job-applications/job/${jobId}`,
        {
          params: { skip, limit },
          headers: this.getAuthHeaders(),
        }
      );
      
      console.log('Get applications for job response:', response.data);
      
      // Extract applications from response structure {job, applications}
      const applications = response.data.applications || [];
      
      // Return empty array if no applications
      return applications;
    } catch (error: any) {
      // Handle 404 as "no applications yet" instead of error
      if (error.response?.status === 404) {
        console.log('No applications found for this job yet - returning empty array');
        return [];
      }
      
      if (error.response?.status === 403) {
        throw new Error('You do not have permission to view applications for this job.');
      }
      
      // Handle CORS and network errors
      if (error.code === 'ERR_NETWORK' || error.message?.includes('CORS')) {
        throw new Error('Cannot connect to backend server. Please check if the Python backend is running on port 8000.');
      }
      
      console.error('Error fetching applications for job:', error);
      throw new Error('Failed to fetch job applications. Please try again.');
    }
  }

  async getApplicationById(applicationId: string): Promise<JobApplicationDetail> {
    try {
      const response = await axios.get<{
        job: JobData;
        candidate: Candidate;
        candidate_cv: CandidateCV;
        job_application: JobApplication;
      }>(
        `${PYTHON_API_URL}/job-applications/${applicationId}`,
        {
          headers: this.getAuthHeaders(),
        }
      );
      
      // Map Python API response to our interface
      return {
        job: response.data.job,
        candidate: response.data.candidate,
        candidate_cv: response.data.candidate_cv,
        job_application: response.data.job_application,
      };
    } catch (error: any) {
      if (error.response?.status === 404) {
        throw new Error('Application not found.');
      }
      if (error.response?.status === 403) {
        throw new Error('You do not have permission to view this application.');
      }
      console.error('Error fetching application details:', error);
      throw new Error('Failed to fetch application details. Please try again.');
    }
  }

  async updateApplicationStatus(
    applicationId: string, 
    statusUpdate: UpdateApplicationStatusDTO
  ): Promise<JobApplication> {
    try {
      const response = await axios.patch<JobApplication>(
        `${PYTHON_API_URL}/job-applications/${applicationId}`,
        statusUpdate,
        {
          headers: {
            ...this.getAuthHeaders(),
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 403) {
        throw new Error('You do not have permission to update this application.');
      }
      if (error.response?.status === 404) {
        throw new Error('Application not found.');
      }
      console.error('Error updating application status:', error);
      throw new Error('Failed to update application status. Please try again.');
    }
  }

  async getAIScreeningResults(jobId: string): Promise<AIScreeningResult> {
    try {
      const response = await axios.get<AIScreeningResult>(
        `${PYTHON_API_URL}/jobs/${jobId}/ai-results`,
        {
          headers: this.getAuthHeaders(),
        }
      );
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 409) {
        throw new Error('JOB_NOT_CLOSED');
      }
      if (error.response?.status === 404) {
        throw new Error('Job not found or no AI screening results available.');
      }
      console.error('Error fetching AI screening results:', error);
      throw new Error('Failed to fetch AI screening results. Please try again.');
    }
  }
}
