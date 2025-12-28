import { IRecruiterRepository } from '../../domain/repositories/IRecruiterRepository';
import { Company } from '../../domain/entities/Company';

/**
 * Use case for fetching all companies
 */
export class GetCompaniesUseCase {
  constructor(private recruiterRepository: IRecruiterRepository) {}

  /**
   * Execute the use case
   * @returns List of companies
   */
  async execute(): Promise<Company[]> {
    return this.recruiterRepository.getCompanies();
  }
}
