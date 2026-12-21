import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserRole } from '@shared/constants/roles';
import { authApi } from '../api/auth.api';
import type { Permission } from '../constants/permissions';
import type {
  AuthUser,
  LoginCredentials,
  RegisterPayload,
} from '../types/auth.types';

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<AuthUser>;
  loginWithStudentGoogle: () => Promise<AuthUser>;
  register: (payload: RegisterPayload) => Promise<AuthUser>;
  logout: () => void;
  hasRole: (roles: readonly UserRole[]) => boolean;
  hasPermission: (permission: Permission) => boolean;
  hasAllPermissions: (permissions: readonly Permission[]) => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      isAuthenticated: false,

      login: async (credentials) => {
        const session = await authApi.login(credentials);
        set({
          user: session.user,
          accessToken: session.accessToken,
          isAuthenticated: true,
        });
        return session.user;
      },

      loginWithStudentGoogle: async () => {
        const session = await authApi.loginWithStudentGoogle();
        set({
          user: session.user,
          accessToken: session.accessToken,
          isAuthenticated: true,
        });
        return session.user;
      },

      register: async (payload) => {
        const session = await authApi.register(payload);
        set({
          user: session.user,
          accessToken: session.accessToken,
          isAuthenticated: true,
        });
        return session.user;
      },

      logout: () => {
        set({
          user: null,
          accessToken: null,
          isAuthenticated: false,
        });
      },

      hasRole: (roles) => {
        const currentUser = get().user;
        if (!currentUser) return false;
        return roles.includes(currentUser.role);
      },

      hasPermission: (permission) => {
        const currentUser = get().user;
        if (!currentUser) return false;
        return currentUser.permissions.includes(permission);
      },

      hasAllPermissions: (permissions) => {
        const currentUser = get().user;
        if (!currentUser) return false;
        return permissions.every((perm) =>
          currentUser.permissions.includes(perm)
        );
      },
    }),
    {
      name: 'sojt-auth-session',
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
