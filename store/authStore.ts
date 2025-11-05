import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  isAdminAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
}

const ADMIN_PASSWORD = "admin123"; // Simple password - change as needed

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAdminAuthenticated: false,
      login: (password: string) => {
        if (password === ADMIN_PASSWORD) {
          set({ isAdminAuthenticated: true });
          return true;
        }
        return false;
      },
      logout: () => set({ isAdminAuthenticated: false }),
    }),
    {
      name: 'admin-auth-storage',
    }
  )
);
