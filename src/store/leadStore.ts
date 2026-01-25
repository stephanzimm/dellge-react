import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Lead, LeadFormData, LeadFilters, LeadStatus } from '../types/lead';

interface LeadState {
  leads: Lead[];
  filters: LeadFilters;

  // Actions
  setFilters: (filters: LeadFilters) => void;
  clearFilters: () => void;
  addLead: (data: LeadFormData) => Lead;
  updateLead: (id: string, data: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
  assignAgent: (id: string, agentId: string) => void;
  addNote: (id: string, note: string) => void;

  // Selectors
  getFilteredLeads: () => Lead[];
  getLeadById: (id: string) => Lead | undefined;
  getLeadsByStatus: (status: LeadStatus) => Lead[];
  getLeadsByAgent: (agentId: string) => Lead[];
  getLeadsByProperty: (propertyId: string) => Lead[];
  getNewLeadsCount: () => number;
}

export const useLeadStore = create<LeadState>()(
  persist(
    (set, get) => ({
      leads: [],
      filters: {},

      setFilters: (filters) => set({ filters }),

      clearFilters: () => set({ filters: {} }),

      addLead: (data) => {
        const newLead: Lead = {
          id: Date.now().toString(),
          name: data.name,
          email: data.email,
          phone: data.phone,
          message: data.message,
          propertyId: data.propertyId,
          status: 'new',
          source: data.source,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          leads: [newLead, ...state.leads],
        }));

        return newLead;
      },

      updateLead: (id, data) => {
        set((state) => ({
          leads: state.leads.map((lead) =>
            lead.id === id
              ? {
                  ...lead,
                  ...data,
                  updatedAt: new Date().toISOString(),
                }
              : lead
          ),
        }));
      },

      deleteLead: (id) => {
        set((state) => ({
          leads: state.leads.filter((lead) => lead.id !== id),
        }));
      },

      updateLeadStatus: (id, status) => {
        set((state) => ({
          leads: state.leads.map((lead) =>
            lead.id === id
              ? {
                  ...lead,
                  status,
                  updatedAt: new Date().toISOString(),
                  contactedAt: status === 'contacted' && !lead.contactedAt
                    ? new Date().toISOString()
                    : lead.contactedAt,
                  closedAt: (status === 'closed' || status === 'lost')
                    ? new Date().toISOString()
                    : lead.closedAt,
                }
              : lead
          ),
        }));
      },

      assignAgent: (id, agentId) => {
        set((state) => ({
          leads: state.leads.map((lead) =>
            lead.id === id
              ? {
                  ...lead,
                  assignedAgentId: agentId,
                  updatedAt: new Date().toISOString(),
                }
              : lead
          ),
        }));
      },

      addNote: (id, note) => {
        set((state) => ({
          leads: state.leads.map((lead) =>
            lead.id === id
              ? {
                  ...lead,
                  notes: lead.notes ? `${lead.notes}\n\n${new Date().toLocaleDateString()}: ${note}` : `${new Date().toLocaleDateString()}: ${note}`,
                  updatedAt: new Date().toISOString(),
                }
              : lead
          ),
        }));
      },

      getFilteredLeads: () => {
        const { leads, filters } = get();

        return leads.filter((lead) => {
          if (filters.status && lead.status !== filters.status) {
            return false;
          }
          if (filters.source && lead.source !== filters.source) {
            return false;
          }
          if (filters.assignedAgentId && lead.assignedAgentId !== filters.assignedAgentId) {
            return false;
          }
          if (filters.propertyId && lead.propertyId !== filters.propertyId) {
            return false;
          }
          if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            const matchesSearch =
              lead.name.toLowerCase().includes(searchLower) ||
              lead.email.toLowerCase().includes(searchLower) ||
              lead.phone.includes(filters.search);
            if (!matchesSearch) return false;
          }
          return true;
        });
      },

      getLeadById: (id) => {
        return get().leads.find((lead) => lead.id === id);
      },

      getLeadsByStatus: (status) => {
        return get().leads.filter((lead) => lead.status === status);
      },

      getLeadsByAgent: (agentId) => {
        return get().leads.filter((lead) => lead.assignedAgentId === agentId);
      },

      getLeadsByProperty: (propertyId) => {
        return get().leads.filter((lead) => lead.propertyId === propertyId);
      },

      getNewLeadsCount: () => {
        return get().leads.filter((lead) => lead.status === 'new').length;
      },
    }),
    {
      name: 'dellge-leads',
      partialize: (state) => ({ leads: state.leads }),
    }
  )
);
