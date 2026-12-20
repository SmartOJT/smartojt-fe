import type { ReactNode } from 'react';
import type { Permission } from '../constants/permissions';
import { useAuthStore } from '../store/auth.store';

interface PermissionGateProps {
  permissions: readonly Permission[];
  fallback?: ReactNode;
  children: ReactNode;
}

/**
 * Ẩn/hiện UI theo quyền RBAC chi tiết (action-level).
 */
export function PermissionGate({
  permissions,
  fallback = null,
  children,
}: PermissionGateProps) {
  const allowed = useAuthStore((state) =>
    state.hasAllPermissions(permissions)
  );

  if (!allowed) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
