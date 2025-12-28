/**
 * Utility function to get company_id for the current user
 */
export const getCompanyIdFromStorage = (): string | null => {
  if (typeof window === 'undefined') return null;
  
  try {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    
    const userData = JSON.parse(userStr);
    return userData.company_id || null;
  } catch (error) {
    console.error('Failed to get company_id from storage:', error);
    return null;
  }
};
