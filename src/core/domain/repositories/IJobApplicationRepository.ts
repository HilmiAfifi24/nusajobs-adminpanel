import { 
  JobApplication, 
  JobApplicationDetail, 
  AIScreeningResult,
  UpdateApplicationStatusDTO 
} from '../entities/JobApplication';

export interface IJobApplicationRepository {
  getApplicationsForJob(jobId: string, skip?: number, limit?: number): Promise<JobApplication[]>;
  getApplicationById(applicationId: string): Promise<JobApplicationDetail>;
  updateApplicationStatus(applicationId: string, status: UpdateApplicationStatusDTO): Promise<JobApplication>;
  getAIScreeningResults(jobId: string): Promise<AIScreeningResult>;
}
