import { Briefcase, CalendarCheck, Inbox, LayoutDashboard } from 'lucide-react';
import type { PortalNavItem } from '@shared/layouts/PortalLayout';

export const COMPANY_NAV: readonly PortalNavItem[] = [
  { label: 'Tổng quan DN', to: '/company', icon: LayoutDashboard, end: true },
  { label: 'Tin tuyển dụng OJT', to: '/company/jobs', icon: Briefcase },
  { label: 'Hồ sơ ứng tuyển', to: '/company/applications', icon: Inbox },
  { label: 'Điểm danh thực tập sinh', to: '/company/attendance', icon: CalendarCheck },
];
