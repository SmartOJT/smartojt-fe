import { Navigate, Route, Routes } from 'react-router-dom';
import { PortalLayout } from '@shared/layouts/PortalLayout';
import { COMPANY_NAV } from './nav';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { CompanyAttendancePage } from './pages/CompanyAttendancePage';
import { CompanyDashboardPage } from './pages/CompanyDashboardPage';
import { JobPostsPage } from './pages/JobPostsPage';

export default function CompanyRoutes() {
  return (
    <Routes>
      <Route element={<PortalLayout navItems={COMPANY_NAV} />}>
        <Route index element={<CompanyDashboardPage />} />
        <Route path="jobs" element={<JobPostsPage />} />
        <Route path="applications" element={<ApplicationsPage />} />
        <Route path="attendance" element={<CompanyAttendancePage />} />
        <Route path="*" element={<Navigate to="/company" replace />} />
      </Route>
    </Routes>
  );
}
