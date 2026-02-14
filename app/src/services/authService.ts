import type { User } from '@/types';

const ADMIN_USER: User = {
  id: '1',
  name: 'Admin User',
  email: 'admin@crm.com',
  role: 'admin'
};

const ADMIN_PASSWORD = 'admin123';

export const authService = {
  login: async (email: string, password: string): Promise<User | null> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (email === ADMIN_USER.email && password === ADMIN_PASSWORD) {
      localStorage.setItem('crm_user', JSON.stringify(ADMIN_USER));
      return ADMIN_USER;
    }
    return null;
  },

  logout: (): void => {
    localStorage.removeItem('crm_user');
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('crm_user');
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  },

  isAuthenticated: (): boolean => {
    return localStorage.getItem('crm_user') !== null;
  }
};
