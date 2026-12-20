export const USER_ROLES = {
  STUDENT: 'student',
  COMPANY: 'company',
  MENTOR: 'mentor',
  STUDENT_AFFAIRS: 'student-affairs',
  OJT_COORDINATOR: 'ojt-coordinator',
  ADMIN: 'admin',
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

export const ROLE_META: Record<
  UserRole,
  { label: string; basePath: string; scope: string }
> = {
  student: {
    label: 'Sinh viên',
    basePath: '/student',
    scope: 'Cá nhân',
  },
  company: {
    label: 'Doanh nghiệp',
    basePath: '/company',
    scope: 'Doanh nghiệp',
  },
  mentor: {
    label: 'Mentor',
    basePath: '/mentor',
    scope: 'SV được gán',
  },
  'student-affairs': {
    label: 'Công tác sinh viên',
    basePath: '/student-affairs',
    scope: 'Sinh viên trường',
  },
  'ojt-coordinator': {
    label: 'Điều phối OJT',
    basePath: '/coordinator',
    scope: 'Toàn kỳ OJT',
  },
  admin: {
    label: 'Quản trị viên',
    basePath: '/admin',
    scope: 'Toàn hệ thống',
  },
};
