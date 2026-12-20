import { CalendarCheck, Users } from 'lucide-react';
import type { PortalNavItem } from '@shared/layouts/PortalLayout';

export const STUDENT_AFFAIRS_NAV: readonly PortalNavItem[] = [
  {
    label: 'Danh sách sinh viên',
    to: '/student-affairs',
    icon: Users,
    end: true,
  },
  {
    label: 'Điểm danh & chuyên cần',
    to: '/student-affairs/attendance',
    icon: CalendarCheck,
  },
];
