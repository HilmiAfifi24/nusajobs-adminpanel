import { JobApplicationRepository } from '../../../infrastructure/repositories/JobApplicationRepository';
import { JobApplication } from '../../domain/entities/JobApplication';

export class GetApplicationsForJobUseCase {
  private repository: JobApplicationRepository;

  constructor() {
    this.repository = new JobApplicationRepository();
  }

  async execute(jobId: string, skip: number = 0, limit: number = 10): Promise<JobApplication[]> {
    if (!jobId) {
      throw new Error('Job ID is required');
    }

    return await this.repository.getApplicationsForJob(jobId, skip, limit);
  }
}
