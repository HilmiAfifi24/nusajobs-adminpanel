import { IRecruiterRepository } from '@/src/core/domain/repositories/IRecruiterRepository';
import { PaginatedRecruiters } from '@/src/core/domain/entities/Recruiter';
import { CreateRecruiterDTO, CreateRecruiterResponse, Company } from '@/src/core/domain/entities/Company';import { 
  RecruiterDetails, 
  UpdatePermissionsDTO, 
  DeactivateRecruiterDTO,
  DeactivateRecruiterResponse 
} from '../../core/domain/entities/RecruiterDetails';import { axiosClient } from '../http/axiosClient';

interface ApiResponse {
  success: boolean;
  data: any[];
  meta: {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

interface CreateRecruiterApiResponse {
  success: boolean;
  message: string;
  data: {
    userId: string;
    email: string;
    name: string;
    companyId: string;
    companyName: string;
    tempPassword: string;
  };
}

interface CompaniesApiResponse {
  success: boolean;
  data: Company[];
}

export class RecruiterRepository implements IRecruiterRepository {
  async getRecruiters(page: number, limit: number): Promise<PaginatedRecruiters> {
    try {
      const response = await axiosClient.get<ApiResponse>(
        `/admin/recruiters?page=${page}&limit=${limit}`
      );

      if (!response.data.success) {
        throw new Error('Failed to fetch recruiters');
      }

      return {
        data: response.data.data,
        meta: response.data.meta,
      };
    } catch (error: any) {
      // Extract error message
      let errorMessage = 'Failed to fetch recruiters';
      
      if (error.response?.data) {
        errorMessage = error.response.data.message || 
                      error.response.data.errors?.[0]?.msg ||
                      error.response.data.errors?.[0]?.message ||
                      'Failed to fetch recruiters';
      } else if (error.message) {
        errorMessage = error.message;
      }

      throw new Error(errorMessage);
    }
  }

  async createRecruiter(data: CreateRecruiterDTO): Promise<CreateRecruiterResponse> {
    try {
      const response = await axiosClient.post<CreateRecruiterApiResponse>('/admin/recruiters', data);

      if (!response.data.success) {
        throw new Error('Failed to create recruiter');
      }

      return {
        ...response.data.data,
        message: response.data.message,
      };
    } catch (error: any) {
      let errorMessage = 'Failed to create recruiter';
      
      if (error.response?.data) {
        errorMessage = error.response.data.message || 
                      error.response.data.errors?.[0]?.msg ||
                      error.response.data.errors?.[0]?.message ||
                      'Failed to create recruiter';
      } else if (error.message) {
        errorMessage = error.message;
      }

      throw new Error(errorMessage);
    }
  }

  async getCompanies(): Promise<Company[]> {
    try {
      const response = await axiosClient.get<CompaniesApiResponse>('/admin/companies');

      if (!response.data.success) {
        throw new Error('Failed to fetch companies');
      }

      return response.data.data;
    } catch (error: any) {
      let errorMessage = 'Failed to fetch companies';
      
      if (error.response?.data) {
        errorMessage = error.response.data.message || 
                      error.response.data.errors?.[0]?.msg ||
                      'Failed to fetch companies';
      } else if (error.message) {
        errorMessage = error.message;
      }

      throw new Error(errorMessage);
    }
  }

  async getRecruiterDetails(id: string): Promise<RecruiterDetails> {
    try {
      const response = await axiosClient.get<{ success: boolean; data: any }>(`/admin/recruiters/${id}`);

      if (!response.data.success) {
        throw new Error('Failed to fetch recruiter details');
      }

      const data = response.data.data;
      
      return {
        id: data.id,
        userId: data.userId,
        email: data.email,
        name: data.name || 'No name provided',
        isActive: data.isActive,
        isEmailVerified: data.isEmailVerified,
        company: {
          id: data.company.id,
          name: data.company.name,
          industry: data.company.industry || undefined,
          location: data.company.locationCity && data.company.locationCountry 
            ? `${data.company.locationCity}, ${data.company.locationCountry}` 
            : undefined,
        },
        permissions: data.permissions,
        createdAt: new Date(data.createdAt).toISOString(),
        lastLogin: data.lastLogin ? new Date(data.lastLogin).toISOString() : undefined,
        jobsPosted: data.stats.jobsPosted,
        activeJobs: data.stats.activeJobs,
      };
    } catch (error: any) {
      let errorMessage = 'Failed to fetch recruiter details';
      
      if (error.response?.data) {
        errorMessage = error.response.data.message || 'Failed to fetch recruiter details';
      } else if (error.message) {
        errorMessage = error.message;
      }

      throw new Error(errorMessage);
    }
  }

  async updatePermissions(id: string, data: UpdatePermissionsDTO): Promise<{ success: boolean; message: string }> {
    try {
      const response = await axiosClient.patch<{ success: boolean; message: string }>(
        `/admin/recruiters/${id}/permissions`,
        data.permissions
      );

      return response.data;
    } catch (error: any) {
      let errorMessage = 'Failed to update permissions';
      
      if (error.response?.data) {
        errorMessage = error.response.data.message || 'Failed to update permissions';
      } else if (error.message) {
        errorMessage = error.message;
      }

      throw new Error(errorMessage);
    }
  }

  async deactivateRecruiter(id: string, data: DeactivateRecruiterDTO): Promise<DeactivateRecruiterResponse> {
    try {
      const response = await axiosClient.patch<{ success: boolean; message: string }>(
        `/admin/recruiters/${id}/deactivate`,
        data
      );

      return {
        success: response.data.success,
        message: response.data.message,
      };
    } catch (error: any) {
      let errorMessage = 'Failed to deactivate recruiter';
      
      if (error.response?.data) {
        errorMessage = error.response.data.message || 'Failed to deactivate recruiter';
      } else if (error.message) {
        errorMessage = error.message;
      }

      throw new Error(errorMessage);
    }
  }
}

