import { useAuthStore } from '../store/auth.store';
import type { Permission } from '../constants/permissions';

export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const accessToken = useAuthStore((state) => state.accessToken);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const login = useAuthStore((state) => state.login);
  const loginWithStudentGoogle = useAuthStore(
    (state) => state.loginWithStudentGoogle
  );
  const register = useAuthStore((state) => state.register);
  const logout = useAuthStore((state) => state.logout);
  const hasRole = useAuthStore((state) => state.hasRole);
  const hasPermission = useAuthStore((state) => state.hasPermission);
  const hasAllPermissions = useAuthStore((state) => state.hasAllPermissions);

  return {
    user,
    accessToken,
    isAuthenticated,
    login,
    loginWithStudentGoogle,
    register,
    logout,
    hasRole,
    hasPermission,
    hasAllPermissions,
  };
}

export function usePermission(permission: Permission): boolean {
  return useAuthStore((state) => state.hasPermission(permission));
}
