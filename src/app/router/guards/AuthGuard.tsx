import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '@features/auth';
import { ROUTE_PATHS } from '../route-paths';

export function AuthGuard() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to={ROUTE_PATHS.LOGIN}
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return <Outlet />;
}
