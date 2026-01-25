import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserFormData } from '../types/user';

interface UserState {
  users: User[];
  currentUser: User | null;

  // Actions
  login: (email: string, password: string) => boolean;
  logout: () => void;
  addUser: (data: UserFormData) => User;
  updateUser: (id: string, data: Partial<UserFormData>) => void;
  deleteUser: (id: string) => void;
  toggleUserActive: (id: string) => void;

  // Selectors
  getUserById: (id: string) => User | undefined;
  getUsersByRole: (role: User['role']) => User[];
  getActiveUsers: () => User[];
}

// Demo admin user
const initialUsers: User[] = [
  {
    id: '1',
    email: 'admin@dellge.com',
    name: 'Administrador',
    role: 'admin',
    phone: '+54 351 123-4567',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
];

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      users: initialUsers,
      currentUser: null,

      login: (email, _password) => {
        const user = get().users.find(
          (u) => u.email.toLowerCase() === email.toLowerCase() && u.isActive
        );
        if (user) {
          const updatedUser = {
            ...user,
            lastLogin: new Date().toISOString(),
          };
          set((state) => ({
            currentUser: updatedUser,
            users: state.users.map((u) => (u.id === user.id ? updatedUser : u)),
          }));
          return true;
        }
        return false;
      },

      logout: () => {
        set({ currentUser: null });
      },

      addUser: (data) => {
        const newUser: User = {
          id: Date.now().toString(),
          email: data.email,
          name: data.name,
          role: data.role,
          phone: data.phone,
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          users: [newUser, ...state.users],
        }));

        return newUser;
      },

      updateUser: (id, data) => {
        set((state) => ({
          users: state.users.map((user) =>
            user.id === id
              ? {
                  ...user,
                  ...data,
                  updatedAt: new Date().toISOString(),
                }
              : user
          ),
        }));
      },

      deleteUser: (id) => {
        set((state) => ({
          users: state.users.filter((user) => user.id !== id),
        }));
      },

      toggleUserActive: (id) => {
        set((state) => ({
          users: state.users.map((user) =>
            user.id === id
              ? { ...user, isActive: !user.isActive, updatedAt: new Date().toISOString() }
              : user
          ),
        }));
      },

      getUserById: (id) => {
        return get().users.find((user) => user.id === id);
      },

      getUsersByRole: (role) => {
        return get().users.filter((user) => user.role === role);
      },

      getActiveUsers: () => {
        return get().users.filter((user) => user.isActive);
      },
    }),
    {
      name: 'dellge-users',
      partialize: (state) => ({ users: state.users, currentUser: state.currentUser }),
    }
  )
);
