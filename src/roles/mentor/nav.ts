import { CalendarCheck, Users } from 'lucide-react';
import type { PortalNavItem } from '@shared/layouts/PortalLayout';

export const MENTOR_NAV: readonly PortalNavItem[] = [
  { label: 'Assigned interns', to: '/mentor', icon: Users, end: true },
  { label: 'Attendance verification', to: '/mentor/attendance', icon: CalendarCheck },
];
