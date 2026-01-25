import type { OperationType, PropertyType } from './property';

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'visiting' | 'negotiating' | 'closed' | 'lost';
export type LeadSource = 'website' | 'whatsapp' | 'phone' | 'referral' | 'walk-in' | 'other';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  message?: string;

  // What they're interested in
  propertyId?: string;
  operationType?: OperationType;
  propertyTypes?: PropertyType[];
  budgetMin?: number;
  budgetMax?: number;

  // Tracking
  status: LeadStatus;
  source: LeadSource;
  assignedAgentId?: string;
  notes?: string;

  // Timestamps
  createdAt: string;
  updatedAt: string;
  contactedAt?: string;
  closedAt?: string;
}

export interface LeadFormData {
  name: string;
  email: string;
  phone: string;
  message?: string;
  propertyId?: string;
  source: LeadSource;
}

export interface LeadFilters {
  status?: LeadStatus;
  source?: LeadSource;
  assignedAgentId?: string;
  propertyId?: string;
  search?: string;
}
