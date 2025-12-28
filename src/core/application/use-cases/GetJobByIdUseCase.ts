import { IJobRepository } from '../../domain/repositories/IJobRepository';
import { Job } from '../../domain/entities/Job';

export class GetJobByIdUseCase {
  constructor(private jobRepository: IJobRepository) {}

  /**
   * Get job details by ID
   * @param jobId Job ID
   * @returns Job details
   */
  async execute(jobId: string): Promise<Job> {
    if (!jobId || jobId.trim().length === 0) {
      throw new Error('Job ID is required');
    }

    return await this.jobRepository.getJobById(jobId);
  }
}
