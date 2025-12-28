import { Company, PaginatedCompanies } from '../../core/domain/entities/CompanyManagement';
import axios from 'axios';

const PYTHON_API_URL = process.env.NEXT_PUBLIC_PYTHON_API_URL || 'http://localhost:8000';

export class CompanyManagementRepository {
  async getCompanies(page: number, limit: number): Promise<PaginatedCompanies> {
    try {
      const skip = (page - 1) * limit;
      const token = localStorage.getItem('accessToken');
      
      if (!token) {
        throw new Error('No authentication token found. Please login first.');
      }

      console.log('Fetching companies from:', `${PYTHON_API_URL}/companies/`);
      console.log('With params:', { skip, limit });
      
      const response = await axios.get<Company[]>(`${PYTHON_API_URL}/companies/`, {
        params: { skip, limit },
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      console.log('Companies response:', response.data);

      const companies = response.data;
      const total = companies.length; // Python endpoint doesn't return total count
      
      return {
        data: companies,
        total: total,
        page: page,
        limit: limit,
        totalPages: Math.ceil(total / limit),
      };
    } catch (error: any) {
      console.error('Error fetching companies:', error);
      
      let errorMessage = 'Failed to fetch companies';
      
      if (error.response?.status === 401) {
        errorMessage = 'Authentication failed. Please login again.';
      } else if (error.response?.status === 403) {
        errorMessage = 'You do not have permission to access companies.';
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

  async getCompanyById(id: string): Promise<Company> {
    try {
      const token = localStorage.getItem('accessToken');
      
      if (!token) {
        throw new Error('No authentication token found. Please login first.');
      }

      const response = await axios.get<Company>(`${PYTHON_API_URL}/companies/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error: any) {
      console.error('Error fetching company:', error);
      throw new Error(error.response?.data?.detail || 'Failed to fetch company details');
    }
  }

  async createCompany(data: {
    name: string;
    description?: string;
    industry: string;
    location_city?: string;
    location_country?: string;
    website_url?: string;
    logo?: File;
  }): Promise<Company> {
    try {
      const token = localStorage.getItem('accessToken');
      
      if (!token) {
        throw new Error('No authentication token found. Please login first.');
      }

      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('industry', data.industry);
      
      if (data.description) formData.append('description', data.description);
      if (data.location_city) formData.append('location_city', data.location_city);
      if (data.location_country) formData.append('location_country', data.location_country);
      if (data.website_url) formData.append('website_url', data.website_url);
      if (data.logo) formData.append('logo', data.logo);

      const response = await axios.post<Company>(`${PYTHON_API_URL}/companies/`, formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data;
    } catch (error: any) {
      console.error('Error creating company:', error);
      throw new Error(error.response?.data?.detail || 'Failed to create company');
    }
  }

  async updateCompany(id: string, data: {
    name?: string;
    description?: string;
    industry?: string;
    location_city?: string;
    location_country?: string;
    website_url?: string;
    logo?: File;
  }): Promise<Company> {
    try {
      const token = localStorage.getItem('accessToken');
      
      if (!token) {
        throw new Error('No authentication token found. Please login first.');
      }

      const formData = new FormData();
      
      if (data.name) formData.append('name', data.name);
      if (data.industry) formData.append('industry', data.industry);
      if (data.description) formData.append('description', data.description);
      if (data.location_city) formData.append('location_city', data.location_city);
      if (data.location_country) formData.append('location_country', data.location_country);
      if (data.website_url) formData.append('website_url', data.website_url);
      if (data.logo) formData.append('logo', data.logo);

      const response = await axios.put<Company>(`${PYTHON_API_URL}/companies/${id}`, formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data;
    } catch (error: any) {
      console.error('Error updating company:', error);
      throw new Error(error.response?.data?.detail || 'Failed to update company');
    }
  }
}
