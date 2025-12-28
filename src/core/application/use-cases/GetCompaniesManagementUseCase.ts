/**
 * Application: Get Companies Use Case
 */
import { PaginatedCompanies } from '../../domain/entities/CompanyManagement';
import { CompanyManagementRepository } from '../../../infrastructure/repositories/CompanyManagementRepository';

export class GetCompaniesManagementUseCase {
  constructor(private repository: CompanyManagementRepository) {}

  async execute(page: number, limit: number): Promise<PaginatedCompanies> {
    if (page < 1) {
      throw new Error('Page number must be at least 1');
    }

    if (limit < 1 || limit > 100) {
      throw new Error('Limit must be between 1 and 100');
    }

    return await this.repository.getCompanies(page, limit);
  }
}
