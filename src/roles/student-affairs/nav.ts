import { CalendarCheck, Users } from 'lucide-react';
import type { PortalNavItem } from '@shared/layouts/PortalLayout';

export const STUDENT_AFFAIRS_NAV: readonly PortalNavItem[] = [
  {
    label: 'Student directory',
    to: '/student-affairs',
    icon: Users,
    end: true,
  },
  {
    label: 'Attendance monitoring',
    to: '/student-affairs/attendance',
    icon: CalendarCheck,
  },
];
