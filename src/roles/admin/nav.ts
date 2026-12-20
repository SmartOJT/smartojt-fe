import { Cpu, History, Users } from 'lucide-react';
import type { PortalNavItem } from '@shared/layouts/PortalLayout';

export const ADMIN_NAV: readonly PortalNavItem[] = [
  { label: 'Người dùng & RBAC', to: '/admin', icon: Users, end: true },
  { label: 'Thiết bị Kiosk IoT', to: '/admin/kiosks', icon: Cpu },
  { label: 'Lịch sử thao tác', to: '/admin/audit-logs', icon: History },
];
