import { ICompanyRepository, CreateCompanyDTO } from '../../domain/repositories/ICompanyRepository';
import { Company } from '../../domain/entities/CompanyManagement';

export class CreateCompanyUseCase {
  constructor(private companyRepository: ICompanyRepository) {}

  /**
   * Create a new company and associate it with the logged-in admin
   * @param data Company creation data
   * @returns Created company
   * @throws Error if admin already has a company or validation fails
   */
  async execute(data: CreateCompanyDTO): Promise<Company> {
    // Validation
    if (!data.name || data.name.trim().length === 0) {
      throw new Error('Company name is required');
    }

    if (!data.industry || data.industry.trim().length === 0) {
      throw new Error('Industry is required');
    }

    if (data.name.length < 2) {
      throw new Error('Company name must be at least 2 characters long');
    }

    if (data.name.length > 100) {
      throw new Error('Company name must not exceed 100 characters');
    }

    if (data.description && data.description.length > 1000) {
      throw new Error('Description must not exceed 1000 characters');
    }

    if (data.website_url) {
      try {
        new URL(data.website_url);
      } catch {
        throw new Error('Invalid website URL format');
      }
    }

    return await this.companyRepository.createCompany(data);
  }
}
