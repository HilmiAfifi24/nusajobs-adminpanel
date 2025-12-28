/**
 * Application: Create Job Use Case
 * Business logic for creating a new job
 */
import { IJobRepository } from '../../domain/repositories/IJobRepository';
import { Job, CreateJobDTO } from '../../domain/entities/Job';

export class CreateJobUseCase {
  constructor(private jobRepository: IJobRepository) {}

  async execute(jobData: CreateJobDTO): Promise<Job> {
    // Validation
    if (!jobData.title || jobData.title.trim().length === 0) {
      throw new Error('Job title is required');
    }

    if (!jobData.description || jobData.description.trim().length === 0) {
      throw new Error('Job description is required');
    }

    return await this.jobRepository.createJob(jobData);
  }
}
