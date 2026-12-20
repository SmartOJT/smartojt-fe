import { Navigate, Route, Routes } from 'react-router-dom';
import { PortalLayout } from '@shared/layouts/PortalLayout';
import { STUDENT_AFFAIRS_NAV } from './nav';
import { StudentAttendancePage } from './pages/StudentAttendancePage';
import { StudentDirectoryPage } from './pages/StudentDirectoryPage';

export default function StudentAffairsRoutes() {
  return (
    <Routes>
      <Route element={<PortalLayout navItems={STUDENT_AFFAIRS_NAV} />}>
        <Route index element={<StudentDirectoryPage />} />
        <Route path="attendance" element={<StudentAttendancePage />} />
        <Route path="*" element={<Navigate to="/student-affairs" replace />} />
      </Route>
    </Routes>
  );
}
