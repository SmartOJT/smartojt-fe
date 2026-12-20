import { Navigate, Route, Routes } from 'react-router-dom';
import { PortalLayout } from '@shared/layouts/PortalLayout';
import { STUDENT_NAV } from './nav';
import { CompanyJobsPage } from './pages/CompanyJobsPage';
import { MyApplicationsPage } from './pages/MyApplicationsPage';
import { MyAttendancePage } from './pages/MyAttendancePage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';

export default function StudentRoutes() {
  return (
    <Routes>
      <Route element={<PortalLayout navItems={STUDENT_NAV} />}>
        <Route index element={<StudentDashboardPage />} />
        <Route path="jobs" element={<CompanyJobsPage />} />
        <Route path="applications" element={<MyApplicationsPage />} />
        <Route path="attendance" element={<MyAttendancePage />} />
        <Route path="*" element={<Navigate to="/student" replace />} />
      </Route>
    </Routes>
  );
}
