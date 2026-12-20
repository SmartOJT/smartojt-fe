import type { UserRole } from '@shared/constants/roles';
import type { Permission } from '../constants/permissions';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  studentCode?: string;
  companyId?: string;
  companyName?: string;
  permissions: readonly Permission[];
}

export interface AuthSession {
  user: AuthUser;
  accessToken: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}
