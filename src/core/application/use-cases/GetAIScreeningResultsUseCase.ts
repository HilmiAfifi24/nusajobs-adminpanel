import { JobApplicationRepository } from '../../../infrastructure/repositories/JobApplicationRepository';
import { AIScreeningResult } from '../../domain/entities/JobApplication';

export class GetAIScreeningResultsUseCase {
  private repository: JobApplicationRepository;

  constructor() {
    this.repository = new JobApplicationRepository();
  }

  async execute(jobId: string): Promise<AIScreeningResult> {
    if (!jobId) {
      throw new Error('Job ID is required');
    }

    return await this.repository.getAIScreeningResults(jobId);
  }
}
