import { Building2, CalendarCheck, CalendarRange, LayoutDashboard } from 'lucide-react';
import type { PortalNavItem } from '@shared/layouts/PortalLayout';

export const COORDINATOR_NAV: readonly PortalNavItem[] = [
  { label: 'Term overview', to: '/coordinator', icon: LayoutDashboard, end: true },
  { label: 'OJT terms', to: '/coordinator/terms', icon: CalendarRange },
  { label: 'Company approvals', to: '/coordinator/companies', icon: Building2 },
  { label: 'Term attendance', to: '/coordinator/attendance', icon: CalendarCheck },
];
