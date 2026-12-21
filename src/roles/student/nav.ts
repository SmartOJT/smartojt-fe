import { Briefcase, CalendarCheck, FileCheck2, LayoutDashboard } from 'lucide-react';
import type { PortalNavItem } from '@shared/layouts/PortalLayout';

export const STUDENT_NAV: readonly PortalNavItem[] = [
  { label: 'Overview', to: '/student', icon: LayoutDashboard, end: true },
  { label: 'Browse companies', to: '/student/jobs', icon: Briefcase },
  { label: 'My applications', to: '/student/applications', icon: FileCheck2 },
  { label: 'My attendance', to: '/student/attendance', icon: CalendarCheck },
];
