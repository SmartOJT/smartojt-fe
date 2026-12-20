import { Briefcase, CalendarCheck, FileCheck2, LayoutDashboard } from 'lucide-react';
import type { PortalNavItem } from '@shared/layouts/PortalLayout';

export const STUDENT_NAV: readonly PortalNavItem[] = [
  { label: 'Tổng quan', to: '/student', icon: LayoutDashboard, end: true },
  { label: 'Tìm công ty OJT', to: '/student/jobs', icon: Briefcase },
  { label: 'Đơn ứng tuyển', to: '/student/applications', icon: FileCheck2 },
  { label: 'Điểm danh của tôi', to: '/student/attendance', icon: CalendarCheck },
];
