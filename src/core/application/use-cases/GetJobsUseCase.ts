/**
 * Application: Get Jobs Use Case
 * Business logic for fetching jobs by company
 */
import { IJobRepository } from '../../domain/repositories/IJobRepository';
import { Job } from '../../domain/entities/Job';

export class GetJobsUseCase {
  constructor(private jobRepository: IJobRepository) {}

  async execute(companyId: string, skip: number = 0, limit: number = 10): Promise<Job[]> {
    if (!companyId) {
      throw new Error('Company ID is required');
    }

    return await this.jobRepository.getJobsByCompany(companyId, skip, limit);
  }
}
