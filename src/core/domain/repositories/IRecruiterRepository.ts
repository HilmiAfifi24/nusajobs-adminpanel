import { PaginatedRecruiters } from '../entities/Recruiter';
import { CreateRecruiterDTO, CreateRecruiterResponse, Company } from '../entities/Company';
import { 
  RecruiterDetails, 
  UpdatePermissionsDTO, 
  DeactivateRecruiterDTO,
  DeactivateRecruiterResponse 
} from '../entities/RecruiterDetails';

// Repository interface for recruiter operations
export interface IRecruiterRepository {
  /**
   * Fetch recruiters with pagination
   * @param page - Page number (1-indexed)
   * @param limit - Number of items per page
   * @returns Paginated list of recruiters
   */
  getRecruiters(page: number, limit: number): Promise<PaginatedRecruiters>;

  /**
   * Create a new recruiter account
   * @param data - Recruiter creation data
   * @returns Created recruiter details with temporary password
   */
  createRecruiter(data: CreateRecruiterDTO): Promise<CreateRecruiterResponse>;

  /**
   * Fetch all companies for dropdown selection
   * @returns List of companies
   */
  getCompanies(): Promise<Company[]>;

  /**
   * Get detailed information about a specific recruiter
   * @param id - Recruiter ID
   * @returns Detailed recruiter information
   */
  getRecruiterDetails(id: string): Promise<RecruiterDetails>;

  /**
   * Update permissions for a recruiter
   * @param id - Recruiter ID
   * @param data - Permissions to update
   * @returns Update result
   */
  updatePermissions(id: string, data: UpdatePermissionsDTO): Promise<{ success: boolean; message: string }>;

  /**
   * Deactivate a recruiter account
   * @param id - Recruiter ID
   * @param data - Deactivation reason
   * @returns Deactivation result
   */
  deactivateRecruiter(id: string, data: DeactivateRecruiterDTO): Promise<DeactivateRecruiterResponse>;
}

