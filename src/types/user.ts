export type UserRole = 'admin' | 'agent' | 'viewer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserCredentials {
  email: string;
  password: string;
}

export interface UserFormData {
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  password?: string;
}
