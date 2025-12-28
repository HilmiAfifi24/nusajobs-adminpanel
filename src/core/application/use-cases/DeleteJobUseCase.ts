/**
 * Application: Delete Job Use Case
 * Business logic for deleting a job
 */
import { IJobRepository } from '../../domain/repositories/IJobRepository';

export class DeleteJobUseCase {
  constructor(private jobRepository: IJobRepository) {}

  async execute(jobId: string): Promise<void> {
    if (!jobId) {
      throw new Error('Job ID is required');
    }

    return await this.jobRepository.deleteJob(jobId);
  }
}
