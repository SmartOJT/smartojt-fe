import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useAuthStore } from '@features/auth';
import { ForbiddenPage } from '@pages/ForbiddenPage';
import { LoginPage } from '@pages/LoginPage';
import { NotFoundPage } from '@pages/NotFoundPage';
import { RegisterPage } from '@pages/RegisterPage';
import { ROLE_META, USER_ROLES } from '@shared/constants/roles';
import { AuthGuard } from './guards/AuthGuard';
import { RoleGuard } from './guards/RoleGuard';
import { ROUTE_PATHS } from './route-paths';

const StudentRoutes = lazy(() => import('@roles/student/routes'));
const CompanyRoutes = lazy(() => import('@roles/company/routes'));
const MentorRoutes = lazy(() => import('@roles/mentor/routes'));
const StudentAffairsRoutes = lazy(
  () => import('@roles/student-affairs/routes')
);
const CoordinatorRoutes = lazy(() => import('@roles/ojt-coordinator/routes'));
const AdminRoutes = lazy(() => import('@roles/admin/routes'));

function RouteLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas text-[14px] text-ink-muted">
      Loading workspace
    </div>
  );
}

function HomeRedirect() {
  const user = useAuthStore((state) => state.user);
  if (!user) {
    return <Navigate to={ROUTE_PATHS.LOGIN} replace />;
  }
  return <Navigate to={ROLE_META[user.role].basePath} replace />;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<HomeRedirect />} />
          <Route path={ROUTE_PATHS.LOGIN} element={<LoginPage />} />
          <Route path={ROUTE_PATHS.REGISTER} element={<RegisterPage />} />
          <Route path={ROUTE_PATHS.FORBIDDEN} element={<ForbiddenPage />} />

          {/* Protected routes — 6 Role RBAC + Company Scope */}
          <Route element={<AuthGuard />}>
            <Route
              element={<RoleGuard allowedRoles={[USER_ROLES.STUDENT]} />}
            >
              <Route
                path={`${ROUTE_PATHS.STUDENT}/*`}
                element={<StudentRoutes />}
              />
            </Route>

            <Route
              element={
                <RoleGuard
                  allowedRoles={[USER_ROLES.COMPANY]}
                  requireCompanyScope
                />
              }
            >
              <Route
                path={`${ROUTE_PATHS.COMPANY}/*`}
                element={<CompanyRoutes />}
              />
            </Route>

            <Route
              element={
                <RoleGuard
                  allowedRoles={[USER_ROLES.MENTOR]}
                  requireCompanyScope
                />
              }
            >
              <Route
                path={`${ROUTE_PATHS.MENTOR}/*`}
                element={<MentorRoutes />}
              />
            </Route>

            <Route
              element={<RoleGuard allowedRoles={[USER_ROLES.STUDENT_AFFAIRS]} />}
            >
              <Route
                path={`${ROUTE_PATHS.STUDENT_AFFAIRS}/*`}
                element={<StudentAffairsRoutes />}
              />
            </Route>

            <Route
              element={<RoleGuard allowedRoles={[USER_ROLES.OJT_COORDINATOR]} />}
            >
              <Route
                path={`${ROUTE_PATHS.COORDINATOR}/*`}
                element={<CoordinatorRoutes />}
              />
            </Route>

            <Route
              element={<RoleGuard allowedRoles={[USER_ROLES.ADMIN]} />}
            >
              <Route
                path={`${ROUTE_PATHS.ADMIN}/*`}
                element={<AdminRoutes />}
              />
            </Route>
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
