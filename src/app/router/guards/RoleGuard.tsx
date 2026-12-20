import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore, type Permission } from '@features/auth';
import type { UserRole } from '@shared/constants/roles';
import { ROUTE_PATHS } from '../route-paths';

interface RoleGuardProps {
  allowedRoles: readonly UserRole[];
  requiredPermissions?: readonly Permission[];
  requireCompanyScope?: boolean;
}

export function RoleGuard({
  allowedRoles,
  requiredPermissions,
  requireCompanyScope = false,
}: RoleGuardProps) {
  const user = useAuthStore((state) => state.user);
  const hasAllPermissions = useAuthStore((state) => state.hasAllPermissions);
  const location = useLocation();

  if (!user) {
    return (
      <Navigate
        to={ROUTE_PATHS.LOGIN}
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  const roleAllowed = allowedRoles.includes(user.role);
  const companyScopeOk = !requireCompanyScope || Boolean(user.companyId);
  const permissionsOk =
    !requiredPermissions || hasAllPermissions(requiredPermissions);

  if (!roleAllowed || !companyScopeOk || !permissionsOk) {
    return (
      <Navigate
        to={ROUTE_PATHS.FORBIDDEN}
        replace
        state={{
          attemptedPath: location.pathname,
          reason: !roleAllowed
            ? 'role'
            : !companyScopeOk
              ? 'company-scope'
              : 'permission',
        }}
      />
    );
  }

  return <Outlet />;
}
