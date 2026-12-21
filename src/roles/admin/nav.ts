import { Cpu, History, Users } from 'lucide-react';
import type { PortalNavItem } from '@shared/layouts/PortalLayout';

export const ADMIN_NAV: readonly PortalNavItem[] = [
  { label: 'Users & RBAC', to: '/admin', icon: Users, end: true },
  { label: 'IoT Kiosks', to: '/admin/kiosks', icon: Cpu },
  { label: 'Audit logs', to: '/admin/audit-logs', icon: History },
];
