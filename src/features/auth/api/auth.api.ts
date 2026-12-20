import { USER_ROLES } from '@shared/constants/roles';
import { ROLE_PERMISSIONS } from '../constants/permissions';
import type {
  AuthSession,
  AuthUser,
  LoginCredentials,
} from '../types/auth.types';

export interface DemoAccount {
  username: string;
  password: string;
  user: AuthUser;
}

/**
 * Tài khoản mẫu cho 6 vai trò để kiểm thử RBAC trước khi nối API ASP.NET Core JWT.
 */
export const DEMO_ACCOUNTS: readonly DemoAccount[] = [
  {
    username: 'student@sojt.edu.vn',
    password: '123456',
    user: {
      id: 'usr-student-01',
      fullName: 'Nguyễn Minh Khang',
      email: 'student@sojt.edu.vn',
      studentCode: 'SE182041',
      role: USER_ROLES.STUDENT,
      permissions: ROLE_PERMISSIONS.student,
    },
  },
  {
    username: 'company@fpt.com',
    password: '123456',
    user: {
      id: 'usr-company-01',
      fullName: 'Trần Quang Huy (HR)',
      email: 'company@fpt.com',
      role: USER_ROLES.COMPANY,
      companyId: 'cmp-fpt-01',
      companyName: 'FPT Software',
      permissions: ROLE_PERMISSIONS.company,
    },
  },
  {
    username: 'mentor@fpt.com',
    password: '123456',
    user: {
      id: 'usr-mentor-01',
      fullName: 'Lê Anh Tuấn',
      email: 'mentor@fpt.com',
      role: USER_ROLES.MENTOR,
      companyId: 'cmp-fpt-01',
      companyName: 'FPT Software',
      permissions: ROLE_PERMISSIONS.mentor,
    },
  },
  {
    username: 'ctsv@sojt.edu.vn',
    password: '123456',
    user: {
      id: 'usr-student-affairs-01',
      fullName: 'Phòng Công tác Sinh viên',
      email: 'ctsv@sojt.edu.vn',
      role: USER_ROLES.STUDENT_AFFAIRS,
      permissions: ROLE_PERMISSIONS['student-affairs'],
    },
  },
  {
    username: 'coordinator@sojt.edu.vn',
    password: '123456',
    user: {
      id: 'usr-coordinator-01',
      fullName: 'Nguyễn Thị Mai (OJT)',
      email: 'coordinator@sojt.edu.vn',
      role: USER_ROLES.OJT_COORDINATOR,
      permissions: ROLE_PERMISSIONS['ojt-coordinator'],
    },
  },
  {
    username: 'admin@sojt.edu.vn',
    password: '123456',
    user: {
      id: 'usr-admin-01',
      fullName: 'Quản trị hệ thống',
      email: 'admin@sojt.edu.vn',
      role: USER_ROLES.ADMIN,
      permissions: ROLE_PERMISSIONS.admin,
    },
  },
];

export const authApi = {
  async login(credentials: LoginCredentials): Promise<AuthSession> {
    await new Promise((resolve) => window.setTimeout(resolve, 220));

    const normalized = credentials.username.trim().toLowerCase();
    const matched = DEMO_ACCOUNTS.find(
      (account) =>
        (account.username.toLowerCase() === normalized ||
          account.user.studentCode?.toLowerCase() === normalized) &&
        account.password === credentials.password
    );

    if (!matched) {
      throw new Error(
        'Sai tài khoản hoặc mật khẩu (mật khẩu mặc định tài khoản mẫu là 123456)'
      );
    }

    return {
      user: matched.user,
      accessToken: `demo-jwt.${matched.user.role}.${Date.now()}`,
    };
  },

  async loginWithStudentGoogle(): Promise<AuthSession> {
    await new Promise((resolve) => window.setTimeout(resolve, 220));
    const studentAccount = DEMO_ACCOUNTS[0]!;
    return {
      user: studentAccount.user,
      accessToken: `demo-google-jwt.student.${Date.now()}`,
    };
  },
};
