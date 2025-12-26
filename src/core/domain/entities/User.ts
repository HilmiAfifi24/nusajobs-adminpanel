/**
 * Domain: User Entity
 * Represents authenticated user (admin/recruiter)
 */
export interface User {
  id: string;
  email: string;
  isEmailVerified: boolean;
  role: 'admin' | 'recruiter';
}
