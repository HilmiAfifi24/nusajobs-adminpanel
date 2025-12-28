import { IRecruiterRepository } from '../../domain/repositories/IRecruiterRepository';
import { PaginatedRecruiters } from '../../domain/entities/Recruiter';

/**
 * Use case for fetching recruiters with pagination
 */
export class GetRecruitersUseCase {
  constructor(private recruiterRepository: IRecruiterRepository) {}

  /**
   * Execute the use case
   * @param page - Page number (1-indexed)
   * @param limit - Number of items per page
   * @returns Paginated list of recruiters
   */
  async execute(page: number, limit: number): Promise<PaginatedRecruiters> {
    // Validate input
    if (page < 1) {
      throw new Error('Page number must be greater than 0');
    }
    if (limit < 1 || limit > 100) {
      throw new Error('Limit must be between 1 and 100');
    }

    return this.recruiterRepository.getRecruiters(page, limit);
  }
}
