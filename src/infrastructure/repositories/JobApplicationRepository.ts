import axios from 'axios';
import { 
  JobApplication, 
  JobApplicationDetail, 
  AIScreeningResult,
  UpdateApplicationStatusDTO 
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
      const response = await axios.get<JobApplication[]>(
        `${PYTHON_API_URL}/job-applications/job/${jobId}`,
        {
          params: { skip, limit },
          headers: this.getAuthHeaders(),
        }
      );
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 403) {
        throw new Error('You do not have permission to view applications for this job.');
      }
      if (error.response?.status === 404) {
        throw new Error('Job not found.');
      }
      console.error('Error fetching applications for job:', error);
      throw new Error('Failed to fetch job applications. Please try again.');
    }
  }

  async getApplicationById(applicationId: string): Promise<JobApplicationDetail> {
    try {
      const response = await axios.get<JobApplicationDetail>(
        `${PYTHON_API_URL}/job-applications/${applicationId}`,
        {
          headers: this.getAuthHeaders(),
        }
      );
      return response.data;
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
