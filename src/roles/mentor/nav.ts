import { CalendarCheck, Users } from 'lucide-react';
import type { PortalNavItem } from '@shared/layouts/PortalLayout';

export const MENTOR_NAV: readonly PortalNavItem[] = [
  { label: 'Sinh viên được gán', to: '/mentor', icon: Users, end: true },
  { label: 'Xác minh điểm danh', to: '/mentor/attendance', icon: CalendarCheck },
];
