/**
 * Application: Get All Jobs Use Case
 */
import { PaginatedJobs } from '../../domain/entities/JobManagement';
import { JobManagementRepository } from '../../../infrastructure/repositories/JobManagementRepository';

export class GetAllJobsUseCase {
  private repository: JobManagementRepository;

  constructor() {
    this.repository = new JobManagementRepository();
  }

  async execute(page: number, limit: number): Promise<PaginatedJobs> {
    if (page < 1) {
      throw new Error('Page number must be at least 1');
    }

    if (limit < 1 || limit > 1000) {
      throw new Error('Limit must be between 1 and 1000');
    }

    return await this.repository.getAllJobs(page, limit);
  }
}
