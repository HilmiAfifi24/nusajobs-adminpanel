import { JobApplicationRepository } from '../../../infrastructure/repositories/JobApplicationRepository';
import { JobApplicationDetail } from '../../domain/entities/JobApplication';

export class GetApplicationDetailUseCase {
  private repository: JobApplicationRepository;

  constructor() {
    this.repository = new JobApplicationRepository();
  }

  async execute(applicationId: string): Promise<JobApplicationDetail> {
    if (!applicationId) {
      throw new Error('Application ID is required');
    }

    return await this.repository.getApplicationById(applicationId);
  }
}
