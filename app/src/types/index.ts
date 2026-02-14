export type LeadStatus = 'new' | 'contacted' | 'converted' | 'lost';

export interface Note {
  id: string;
  content: string;
  createdAt: string;
  createdBy: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  source: string;
  status: LeadStatus;
  notes: Note[];
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export interface LeadStats {
  total: number;
  new: number;
  contacted: number;
  converted: number;
  lost: number;
  conversionRate: number;
}
