import { Navigate, Route, Routes } from 'react-router-dom';
import { PortalLayout } from '@shared/layouts/PortalLayout';
import { COORDINATOR_NAV } from './nav';
import { AttendanceOverviewPage } from './pages/AttendanceOverviewPage';
import { CompanyApprovalPage } from './pages/CompanyApprovalPage';
import { CoordinatorDashboardPage } from './pages/CoordinatorDashboardPage';
import { OjtTermsPage } from './pages/OjtTermsPage';

export default function CoordinatorRoutes() {
  return (
    <Routes>
      <Route element={<PortalLayout navItems={COORDINATOR_NAV} />}>
        <Route index element={<CoordinatorDashboardPage />} />
        <Route path="terms" element={<OjtTermsPage />} />
        <Route path="companies" element={<CompanyApprovalPage />} />
        <Route path="attendance" element={<AttendanceOverviewPage />} />
        <Route path="*" element={<Navigate to="/coordinator" replace />} />
      </Route>
    </Routes>
  );
}
