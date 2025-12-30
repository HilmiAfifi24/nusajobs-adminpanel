import { JobApplicationRepository } from '../../../infrastructure/repositories/JobApplicationRepository';
import { JobApplication, ApplicationStatus } from '../../domain/entities/JobApplication';

export class UpdateApplicationStatusUseCase {
  private repository: JobApplicationRepository;

  constructor() {
    this.repository = new JobApplicationRepository();
  }

  async execute(applicationId: string, status: ApplicationStatus): Promise<JobApplication> {
    if (!applicationId) {
      throw new Error('Application ID is required');
    }

    if (!status) {
      throw new Error('Status is required');
    }

    const validStatuses: ApplicationStatus[] = ['applied', 'screened', 'shortlisted', 'rejected'];
    if (!validStatuses.includes(status)) {
      throw new Error('Invalid status. Must be one of: applied, screened, shortlisted, rejected');
    }

    return await this.repository.updateApplicationStatus(applicationId, { status });
  }
}
