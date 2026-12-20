import { Building2, CalendarCheck, CalendarRange, LayoutDashboard } from 'lucide-react';
import type { PortalNavItem } from '@shared/layouts/PortalLayout';

export const COORDINATOR_NAV: readonly PortalNavItem[] = [
  { label: 'Tổng quan kỳ OJT', to: '/coordinator', icon: LayoutDashboard, end: true },
  { label: 'Quản lý kỳ OJT', to: '/coordinator/terms', icon: CalendarRange },
  { label: 'Duyệt doanh nghiệp', to: '/coordinator/companies', icon: Building2 },
  { label: 'Điểm danh toàn kỳ', to: '/coordinator/attendance', icon: CalendarCheck },
];
