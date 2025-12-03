export interface User {
  id: string;
  name: string;
  email: string;
  role: 'applicant' | 'admin';
}

export interface Convocatoria {
  id: string;
  title: string;
  organization: string;
  description: string;
  requirements: string[];
  deadline: string; // ISO date string
  status: 'open' | 'closed' | 'reviewing';
  salary?: string;
  location: string;
  tags: string[];
}

export type ViewState = 'login' | 'register' | 'dashboard';

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}