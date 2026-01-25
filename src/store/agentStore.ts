import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Agent, AgentFormData, AgentFilters } from '../types/agent';
import type { PropertyType } from '../types/property';

interface AgentState {
  agents: Agent[];
  filters: AgentFilters;

  // Actions
  setFilters: (filters: AgentFilters) => void;
  clearFilters: () => void;
  addAgent: (data: AgentFormData) => Agent;
  updateAgent: (id: string, data: Partial<AgentFormData>) => void;
  deleteAgent: (id: string) => void;
  toggleAgentActive: (id: string) => void;
  linkUserToAgent: (agentId: string, userId: string) => void;

  // Selectors
  getFilteredAgents: () => Agent[];
  getAgentById: (id: string) => Agent | undefined;
  getAgentByUserId: (userId: string) => Agent | undefined;
  getActiveAgents: () => Agent[];
  getAgentsBySpecialization: (type: PropertyType) => Agent[];
  getAgentsByNeighborhood: (neighborhood: string) => Agent[];
}

// Demo agents
const initialAgents: Agent[] = [
  {
    id: '1',
    name: 'María García',
    email: 'maria@dellge.com',
    phone: '+54 351 234-5678',
    whatsapp: '+543512345678',
    bio: 'Especialista en propiedades residenciales con más de 10 años de experiencia en el mercado inmobiliario de Córdoba.',
    specializations: ['casa', 'departamento', 'duplex'],
    neighborhoods: ['Villa Allende', 'Mendiolaza', 'Villa Carlos Paz'],
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'Carlos Rodríguez',
    email: 'carlos@dellge.com',
    phone: '+54 351 345-6789',
    whatsapp: '+543513456789',
    bio: 'Experto en inversiones inmobiliarias y propiedades comerciales.',
    specializations: ['local', 'oficina', 'terreno'],
    neighborhoods: ['Córdoba Capital', 'B° Pueyrredón', 'Nueva Córdoba'],
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
];

export const useAgentStore = create<AgentState>()(
  persist(
    (set, get) => ({
      agents: initialAgents,
      filters: {},

      setFilters: (filters) => set({ filters }),

      clearFilters: () => set({ filters: {} }),

      addAgent: (data) => {
        const newAgent: Agent = {
          id: Date.now().toString(),
          name: data.name,
          email: data.email,
          phone: data.phone,
          whatsapp: data.whatsapp,
          photo: data.photo,
          bio: data.bio,
          specializations: data.specializations,
          neighborhoods: data.neighborhoods,
          isActive: data.isActive,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          agents: [newAgent, ...state.agents],
        }));

        return newAgent;
      },

      updateAgent: (id, data) => {
        set((state) => ({
          agents: state.agents.map((agent) =>
            agent.id === id
              ? {
                  ...agent,
                  ...data,
                  updatedAt: new Date().toISOString(),
                }
              : agent
          ),
        }));
      },

      deleteAgent: (id) => {
        set((state) => ({
          agents: state.agents.filter((agent) => agent.id !== id),
        }));
      },

      toggleAgentActive: (id) => {
        set((state) => ({
          agents: state.agents.map((agent) =>
            agent.id === id
              ? { ...agent, isActive: !agent.isActive, updatedAt: new Date().toISOString() }
              : agent
          ),
        }));
      },

      linkUserToAgent: (agentId, userId) => {
        set((state) => ({
          agents: state.agents.map((agent) =>
            agent.id === agentId
              ? { ...agent, userId, updatedAt: new Date().toISOString() }
              : agent
          ),
        }));
      },

      getFilteredAgents: () => {
        const { agents, filters } = get();

        return agents.filter((agent) => {
          if (filters.isActive !== undefined && agent.isActive !== filters.isActive) {
            return false;
          }
          if (filters.specialization && !agent.specializations?.includes(filters.specialization)) {
            return false;
          }
          if (filters.neighborhood && !agent.neighborhoods?.some(
            (n) => n.toLowerCase().includes(filters.neighborhood!.toLowerCase())
          )) {
            return false;
          }
          if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            const matchesSearch =
              agent.name.toLowerCase().includes(searchLower) ||
              agent.email.toLowerCase().includes(searchLower);
            if (!matchesSearch) return false;
          }
          return true;
        });
      },

      getAgentById: (id) => {
        return get().agents.find((agent) => agent.id === id);
      },

      getAgentByUserId: (userId) => {
        return get().agents.find((agent) => agent.userId === userId);
      },

      getActiveAgents: () => {
        return get().agents.filter((agent) => agent.isActive);
      },

      getAgentsBySpecialization: (type) => {
        return get().agents.filter(
          (agent) => agent.isActive && agent.specializations?.includes(type)
        );
      },

      getAgentsByNeighborhood: (neighborhood) => {
        return get().agents.filter(
          (agent) =>
            agent.isActive &&
            agent.neighborhoods?.some((n) =>
              n.toLowerCase().includes(neighborhood.toLowerCase())
            )
        );
      },
    }),
    {
      name: 'dellge-agents',
      partialize: (state) => ({ agents: state.agents }),
    }
  )
);
