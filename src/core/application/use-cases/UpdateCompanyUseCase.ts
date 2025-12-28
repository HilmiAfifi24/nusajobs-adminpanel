import { ICompanyRepository, UpdateCompanyDTO } from '../../domain/repositories/ICompanyRepository';
import { Company } from '../../domain/entities/CompanyManagement';

export class UpdateCompanyUseCase {
  constructor(private companyRepository: ICompanyRepository) {}

  /**
   * Update the admin's company
   * @param data Company update data
   * @returns Updated company
   * @throws Error if validation fails or company not found
   */
  async execute(data: UpdateCompanyDTO): Promise<Company> {
    // Validation
    if (data.name !== undefined) {
      if (data.name.trim().length === 0) {
        throw new Error('Company name cannot be empty');
      }

      if (data.name.length < 2) {
        throw new Error('Company name must be at least 2 characters long');
      }

      if (data.name.length > 100) {
        throw new Error('Company name must not exceed 100 characters');
      }
    }

    if (data.description !== undefined && data.description.length > 1000) {
      throw new Error('Description must not exceed 1000 characters');
    }

    if (data.industry !== undefined && data.industry.trim().length === 0) {
      throw new Error('Industry cannot be empty');
    }

    if (data.website_url !== undefined && data.website_url.trim().length > 0) {
      try {
        new URL(data.website_url);
      } catch {
        throw new Error('Invalid website URL format');
      }
    }

    return await this.companyRepository.updateCompany(data);
  }
}
