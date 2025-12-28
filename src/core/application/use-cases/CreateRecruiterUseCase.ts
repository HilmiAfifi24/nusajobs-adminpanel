import { IRecruiterRepository } from '../../domain/repositories/IRecruiterRepository';
import { CreateRecruiterDTO, CreateRecruiterResponse } from '../../domain/entities/Company';

/**
 * Use case for creating a new recruiter account
 */
export class CreateRecruiterUseCase {
  constructor(private recruiterRepository: IRecruiterRepository) {}

  /**
   * Execute the use case
   * @param data - Recruiter creation data
   * @returns Created recruiter details
   */
  async execute(data: CreateRecruiterDTO): Promise<CreateRecruiterResponse> {
    // Validate input
    if (!data.email || !data.email.includes('@')) {
      throw new Error('Valid email is required');
    }
    if (!data.name || data.name.trim().length < 2) {
      throw new Error('Name must be at least 2 characters');
    }
    if (!data.companyId) {
      throw new Error('Company selection is required');
    }

    return this.recruiterRepository.createRecruiter(data);
  }
}
