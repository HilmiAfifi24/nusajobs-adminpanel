import { ICompanyRepository } from '../../domain/repositories/ICompanyRepository';
import { Company } from '../../domain/entities/CompanyManagement';

export class GetMyCompanyUseCase {
  constructor(private companyRepository: ICompanyRepository) {}

  /**
   * Get the company associated with the currently logged-in admin
   * @returns Company if admin has one, null if not
   */
  async execute(): Promise<Company | null> {
    return await this.companyRepository.getMyCompany();
  }
}
