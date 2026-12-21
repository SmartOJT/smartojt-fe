import { Briefcase, CalendarCheck, Inbox, LayoutDashboard } from 'lucide-react';
import type { PortalNavItem } from '@shared/layouts/PortalLayout';

export const COMPANY_NAV: readonly PortalNavItem[] = [
  { label: 'Overview', to: '/company', icon: LayoutDashboard, end: true },
  { label: 'Job posts', to: '/company/jobs', icon: Briefcase },
  { label: 'Applications', to: '/company/applications', icon: Inbox },
  { label: 'Intern attendance', to: '/company/attendance', icon: CalendarCheck },
];
