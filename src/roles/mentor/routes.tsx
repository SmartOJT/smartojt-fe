import { Navigate, Route, Routes } from 'react-router-dom';
import { PortalLayout } from '@shared/layouts/PortalLayout';
import { MENTOR_NAV } from './nav';
import { AttendanceVerifyPage } from './pages/AttendanceVerifyPage';
import { MentorInternsPage } from './pages/MentorInternsPage';

export default function MentorRoutes() {
  return (
    <Routes>
      <Route element={<PortalLayout navItems={MENTOR_NAV} />}>
        <Route index element={<MentorInternsPage />} />
        <Route path="attendance" element={<AttendanceVerifyPage />} />
        <Route path="*" element={<Navigate to="/mentor" replace />} />
      </Route>
    </Routes>
  );
}
