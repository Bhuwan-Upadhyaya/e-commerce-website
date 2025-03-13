export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'customer';
}

export interface LoginCredentials {
  email: string;
  password: string;
} 