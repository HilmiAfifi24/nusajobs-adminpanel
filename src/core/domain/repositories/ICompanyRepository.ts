import { Company } from '../entities/CompanyManagement';

export interface CreateCompanyDTO {
  name: string;
  description?: string;
  industry: string;
  location_city?: string;
  location_country?: string;
  website_url?: string;
  logo?: File;
}

export interface UpdateCompanyDTO {
  name?: string;
  description?: string;
  industry?: string;
  location_city?: string;
  location_country?: string;
  website_url?: string;
  logo?: File;
}

export interface ICompanyRepository {
  /**
   * Get the company associated with the currently logged-in admin
   * @returns Company if admin has one, null if not
   */
  getMyCompany(): Promise<Company | null>;

  /**
   * Create a new company and associate it with the logged-in admin
   * @param data Company creation data
   * @returns Created company
   */
  createCompany(data: CreateCompanyDTO): Promise<Company>;

  /**
   * Update the admin's company
   * @param data Company update data
   * @returns Updated company
   */
  updateCompany(data: UpdateCompanyDTO): Promise<Company>;
}
