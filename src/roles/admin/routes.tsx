import { Navigate, Route, Routes } from 'react-router-dom';
import { PortalLayout } from '@shared/layouts/PortalLayout';
import { ADMIN_NAV } from './nav';
import { AuditLogsPage } from './pages/AuditLogsPage';
import { KiosksPage } from './pages/KiosksPage';
import { UsersPage } from './pages/UsersPage';

export default function AdminRoutes() {
  return (
    <Routes>
      <Route element={<PortalLayout navItems={ADMIN_NAV} />}>
        <Route index element={<UsersPage />} />
        <Route path="kiosks" element={<KiosksPage />} />
        <Route path="audit-logs" element={<AuditLogsPage />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  );
}
