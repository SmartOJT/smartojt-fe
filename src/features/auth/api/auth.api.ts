import { USER_ROLES } from '@shared/constants/roles';
import { ROLE_PERMISSIONS } from '../constants/permissions';
import type {
  AuthSession,
  AuthUser,
  LoginCredentials,
  RegisterPayload,
} from '../types/auth.types';

export interface DemoAccount {
  username: string;
  password: string;
  user: AuthUser;
}

const REGISTERED_ACCOUNTS_KEY = 'sojt-registered-accounts';

/**
 * Sample accounts for all 6 roles to test RBAC before connecting ASP.NET Core JWT API.
 * Default strong password complies with FE password regex: Sojt@123
 */
export const DEMO_ACCOUNTS: readonly DemoAccount[] = [
  {
    username: 'student@sojt.edu.vn',
    password: 'Sojt@123',
    user: {
      id: 'usr-student-01',
      fullName: 'Nguyen Minh Khang',
      email: 'student@sojt.edu.vn',
      studentCode: 'SE182041',
      dob: '2004-05-14',
      phone: '0912345678',
      role: USER_ROLES.STUDENT,
      permissions: ROLE_PERMISSIONS.student,
    },
  },
  {
    username: 'company@fpt.com',
    password: 'Sojt@123',
    user: {
      id: 'usr-company-01',
      fullName: 'Tran Quang Huy',
      email: 'company@fpt.com',
      phone: '0903456789',
      role: USER_ROLES.COMPANY,
      companyId: 'cmp-fpt-01',
      companyName: 'FPT Software',
      taxCode: '0101248141',
      permissions: ROLE_PERMISSIONS.company,
    },
  },
  {
    username: 'mentor@fpt.com',
    password: 'Sojt@123',
    user: {
      id: 'usr-mentor-01',
      fullName: 'Le Anh Tuan',
      email: 'mentor@fpt.com',
      role: USER_ROLES.MENTOR,
      companyId: 'cmp-fpt-01',
      companyName: 'FPT Software',
      permissions: ROLE_PERMISSIONS.mentor,
    },
  },
  {
    username: 'ctsv@sojt.edu.vn',
    password: 'Sojt@123',
    user: {
      id: 'usr-student-affairs-01',
      fullName: 'Student Affairs Office',
      email: 'ctsv@sojt.edu.vn',
      role: USER_ROLES.STUDENT_AFFAIRS,
      permissions: ROLE_PERMISSIONS['student-affairs'],
    },
  },
  {
    username: 'coordinator@sojt.edu.vn',
    password: 'Sojt@123',
    user: {
      id: 'usr-coordinator-01',
      fullName: 'Nguyen Thi Mai',
      email: 'coordinator@sojt.edu.vn',
      role: USER_ROLES.OJT_COORDINATOR,
      permissions: ROLE_PERMISSIONS['ojt-coordinator'],
    },
  },
  {
    username: 'admin@sojt.edu.vn',
    password: 'Sojt@123',
    user: {
      id: 'usr-admin-01',
      fullName: 'System Administrator',
      email: 'admin@sojt.edu.vn',
      role: USER_ROLES.ADMIN,
      permissions: ROLE_PERMISSIONS.admin,
    },
  },
];

function readRegisteredAccounts(): DemoAccount[] {
  try {
    const raw = window.localStorage.getItem(REGISTERED_ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as DemoAccount[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRegisteredAccount(account: DemoAccount): void {
  const existing = readRegisteredAccounts();
  window.localStorage.setItem(
    REGISTERED_ACCOUNTS_KEY,
    JSON.stringify([...existing, account])
  );
}

export const authApi = {
  async login(credentials: LoginCredentials): Promise<AuthSession> {
    await new Promise((resolve) => window.setTimeout(resolve, 220));

    const normalized = credentials.username.trim().toLowerCase();
    const allAccounts = [...DEMO_ACCOUNTS, ...readRegisteredAccounts()];
    const matched = allAccounts.find(
      (account) =>
        (account.username.toLowerCase() === normalized ||
          account.user.studentCode?.toLowerCase() === normalized) &&
        account.password === credentials.password
    );

    if (!matched) {
      throw new Error(
        'Invalid credentials. Demo accounts use password Sojt@123'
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

  async register(payload: RegisterPayload): Promise<AuthSession> {
    await new Promise((resolve) => window.setTimeout(resolve, 260));

    const normalizedEmail = payload.email.trim().toLowerCase();
    const normalizedStudentCode = payload.studentCode?.trim().toUpperCase();
    const allAccounts = [...DEMO_ACCOUNTS, ...readRegisteredAccounts()];

    if (
      allAccounts.some((acc) => acc.username.toLowerCase() === normalizedEmail)
    ) {
      throw new Error('This email address is already registered');
    }

    if (
      normalizedStudentCode &&
      allAccounts.some(
        (acc) => acc.user.studentCode?.toUpperCase() === normalizedStudentCode
      )
    ) {
      throw new Error('This student code is already registered');
    }

    const user: AuthUser =
      payload.role === 'student'
        ? {
            id: `usr-student-${Date.now()}`,
            fullName: payload.fullName.trim(),
            email: normalizedEmail,
            phone: payload.phone.trim(),
            dob: payload.dob?.trim(),
            studentCode: normalizedStudentCode,
            role: USER_ROLES.STUDENT,
            permissions: ROLE_PERMISSIONS.student,
          }
        : {
            id: `usr-company-${Date.now()}`,
            fullName: payload.fullName.trim(),
            email: normalizedEmail,
            phone: payload.phone.trim(),
            role: USER_ROLES.COMPANY,
            companyId: `cmp-${Date.now()}`,
            companyName: payload.companyName?.trim(),
            taxCode: payload.taxCode?.trim(),
            permissions: ROLE_PERMISSIONS.company,
          };

    saveRegisteredAccount({
      username: normalizedEmail,
      password: payload.password,
      user,
    });

    return {
      user,
      accessToken: `demo-jwt.${user.role}.${Date.now()}`,
    };
  },
};
