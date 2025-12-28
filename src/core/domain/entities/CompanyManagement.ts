export interface Company {
  id: string;
  name: string;
  description?: string;
  industry: string;
  location_city?: string;
  location_country?: string;
  website_url?: string;
  logo_url?: string;
  verification_status: 'verified' | 'unverified' | 'pending';
  created_at: string;
  updated_at: string;
}

export interface PaginatedCompanies {
  data: Company[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
