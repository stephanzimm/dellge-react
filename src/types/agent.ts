import type { PropertyType } from './property';

export interface Agent {
  id: string;
  userId?: string;
  name: string;
  email: string;
  phone: string;
  whatsapp?: string;
  photo?: string;
  bio?: string;
  specializations?: PropertyType[];
  neighborhoods?: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AgentFormData {
  name: string;
  email: string;
  phone: string;
  whatsapp?: string;
  photo?: string;
  bio?: string;
  specializations?: PropertyType[];
  neighborhoods?: string[];
  isActive: boolean;
}

export interface AgentFilters {
  isActive?: boolean;
  specialization?: PropertyType;
  neighborhood?: string;
  search?: string;
}
