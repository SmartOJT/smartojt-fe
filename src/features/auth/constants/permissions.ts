import type { UserRole } from '@shared/constants/roles';

export const PERMISSIONS = {
  // Recruitment & OJT Cycle
  TERM_MANAGE: 'term:manage',
  COMPANY_APPROVE: 'company:approve',
  JOB_VIEW: 'job:view',
  JOB_MANAGE: 'job:manage',
  APPLICATION_CREATE: 'application:create',
  APPLICATION_REVIEW: 'application:review',
  MENTOR_ASSIGN: 'mentor:assign',

  // Student Attendance & IoT
  ATTENDANCE_VIEW_OWN: 'attendance:view_own',
  ATTENDANCE_VIEW_COMPANY: 'attendance:view_company',
  ATTENDANCE_VIEW_ASSIGNED: 'attendance:view_assigned',
  ATTENDANCE_VIEW_ALL: 'attendance:view_all',
  ATTENDANCE_VERIFY: 'attendance:verify',
  ATTENDANCE_EXPORT: 'attendance:export',

  // Kiosk & Admin
  KIOSK_VIEW_COMPANY: 'kiosk:view_company',
  KIOSK_MANAGE_ALL: 'kiosk:manage_all',
  USER_MANAGE: 'user:manage',
  AUDIT_VIEW: 'audit:view',
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ROLE_PERMISSIONS: Record<UserRole, readonly Permission[]> = {
  student: [
    PERMISSIONS.JOB_VIEW,
    PERMISSIONS.APPLICATION_CREATE,
    PERMISSIONS.ATTENDANCE_VIEW_OWN,
  ],
  company: [
    PERMISSIONS.JOB_VIEW,
    PERMISSIONS.JOB_MANAGE,
    PERMISSIONS.APPLICATION_REVIEW,
    PERMISSIONS.MENTOR_ASSIGN,
    PERMISSIONS.ATTENDANCE_VIEW_COMPANY,
    PERMISSIONS.KIOSK_VIEW_COMPANY,
  ],
  mentor: [
    PERMISSIONS.ATTENDANCE_VIEW_ASSIGNED,
    PERMISSIONS.ATTENDANCE_VERIFY,
  ],
  'student-affairs': [
    PERMISSIONS.ATTENDANCE_VIEW_ALL,
    PERMISSIONS.ATTENDANCE_EXPORT,
  ],
  'ojt-coordinator': [
    PERMISSIONS.TERM_MANAGE,
    PERMISSIONS.COMPANY_APPROVE,
    PERMISSIONS.JOB_VIEW,
    PERMISSIONS.ATTENDANCE_VIEW_ALL,
    PERMISSIONS.ATTENDANCE_EXPORT,
  ],
  admin: [
    PERMISSIONS.USER_MANAGE,
    PERMISSIONS.KIOSK_MANAGE_ALL,
    PERMISSIONS.ATTENDANCE_VIEW_ALL,
    PERMISSIONS.AUDIT_VIEW,
  ],
};
