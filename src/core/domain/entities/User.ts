export interface User {
  id: string;
  email: string;
  isEmailVerified: boolean;
  role: 'admin' | 'recruiter';
  company_id?: string;
}
