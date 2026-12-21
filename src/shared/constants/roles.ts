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
    label: 'Student',
    basePath: '/student',
    scope: 'Personal',
  },
  company: {
    label: 'Company',
    basePath: '/company',
    scope: 'Company scope',
  },
  mentor: {
    label: 'Mentor',
    basePath: '/mentor',
    scope: 'Assigned interns',
  },
  'student-affairs': {
    label: 'Student Affairs',
    basePath: '/student-affairs',
    scope: 'University students',
  },
  'ojt-coordinator': {
    label: 'OJT Coordinator',
    basePath: '/coordinator',
    scope: 'Full OJT term',
  },
  admin: {
    label: 'Administrator',
    basePath: '/admin',
    scope: 'System wide',
  },
};
