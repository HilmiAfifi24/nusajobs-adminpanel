import { ICompanyRepository } from '../../core/domain/repositories/ICompanyRepository';
import { Company } from '../../core/domain/entities/CompanyManagement';
import { CreateCompanyDTO, UpdateCompanyDTO } from '../../core/domain/repositories/ICompanyRepository';
import axios, { AxiosInstance } from 'axios';

const PYTHON_API_URL = process.env.NEXT_PUBLIC_PYTHON_API_URL || 'http://localhost:8000';

export class CompanyRepository implements ICompanyRepository {
  private axiosInstance: AxiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: PYTHON_API_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to include auth token
    this.axiosInstance.interceptors.request.use(
      (config) => {
        if (typeof window !== 'undefined') {
          const token = localStorage.getItem('accessToken');
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Add response interceptor to handle 404 on /companies/me silently
    this.axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        // Suppress logging for expected 404 on /companies/me
        if (error.config?.url?.includes('/companies/me') && error.response?.status === 404) {
          // Return error silently without logging
          return Promise.reject(error);
        }
        // For other errors, log normally
        console.error('API Error:', error);
        return Promise.reject(error);
      }
    );
  }

  async getMyCompany(): Promise<Company | null> {
    try {
      const response = await this.axiosInstance.get<Company>('/companies/me');
      console.log('GET /companies/me response:', response.data);
      return response.data;
    } catch (error: any) {
      // If 404, admin doesn't have a company yet - this is expected and not an error
      if (error.response?.status === 404) {
        console.log('Admin does not have a company yet (404) - this is normal for new admins');
        return null;
      }

      // Only log actual errors, not expected 404
      console.error('Error fetching admin company:', error);
      
      let errorMessage = 'Failed to fetch company';
      
      if (error.response?.status === 401) {
        errorMessage = 'Authentication failed. Please login again.';
      } else if (error.response?.status === 403) {
        errorMessage = 'You do not have permission to access this company.';
      } else if (error.response?.data?.detail) {
        errorMessage = error.response.data.detail;
      } else if (error.code === 'ERR_NETWORK') {
        errorMessage = 'Cannot connect to Python backend. Please ensure it is running on port 8000.';
      } else if (error.message) {
        errorMessage = error.message;
      }

      throw new Error(errorMessage);
    }
  }

  async createCompany(data: CreateCompanyDTO): Promise<Company> {
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('industry', data.industry);
      
      if (data.description) formData.append('description', data.description);
      if (data.location_city) formData.append('location_city', data.location_city);
      if (data.location_country) formData.append('location_country', data.location_country);
      if (data.website_url) formData.append('website_url', data.website_url);
      if (data.logo) formData.append('logo', data.logo);

      const response = await this.axiosInstance.post<Company>('/companies/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data;
    } catch (error: any) {
      console.error('Error creating company:', error);
      
      let errorMessage = 'Failed to create company';
      
      if (error.response?.status === 401) {
        errorMessage = 'Authentication failed. Please login again.';
      } else if (error.response?.status === 403) {
        errorMessage = 'You do not have permission to create a company.';
      } else if (error.response?.data?.detail) {
        if (error.response.data.detail.includes('already has a company')) {
          errorMessage = 'You already have a company. Each admin can only create one company.';
        } else {
          errorMessage = error.response.data.detail;
        }
      } else if (error.code === 'ERR_NETWORK') {
        errorMessage = 'Cannot connect to Python backend. Please ensure it is running on port 8000.';
      } else if (error.message) {
        errorMessage = error.message;
      }

      throw new Error(errorMessage);
    }
  }

  async updateCompany(data: UpdateCompanyDTO): Promise<Company> {
    try {
      const formData = new FormData();
      
      if (data.name) formData.append('name', data.name);
      if (data.industry) formData.append('industry', data.industry);
      if (data.description) formData.append('description', data.description);
      if (data.location_city) formData.append('location_city', data.location_city);
      if (data.location_country) formData.append('location_country', data.location_country);
      if (data.website_url) formData.append('website_url', data.website_url);
      if (data.logo) formData.append('logo', data.logo);

      const response = await this.axiosInstance.put<Company>('/companies/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data;
    } catch (error: any) {
      console.error('Error updating company:', error);
      
      let errorMessage = 'Failed to update company';
      
      if (error.response?.status === 401) {
        errorMessage = 'Authentication failed. Please login again.';
      } else if (error.response?.status === 403) {
        errorMessage = 'You do not have permission to update this company.';
      } else if (error.response?.status === 404) {
        errorMessage = 'Company not found. Please create a company first.';
      } else if (error.response?.data?.detail) {
        errorMessage = error.response.data.detail;
      } else if (error.code === 'ERR_NETWORK') {
        errorMessage = 'Cannot connect to Python backend. Please ensure it is running on port 8000.';
      } else if (error.message) {
        errorMessage = error.message;
      }

      throw new Error(errorMessage);
    }
  }
}
