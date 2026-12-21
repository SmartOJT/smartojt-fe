import type { UserRole } from '@shared/constants/roles';
import type { Permission } from '../constants/permissions';

export type RegisterRole = 'student' | 'company';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  studentCode?: string;
  dob?: string;
  phone?: string;
  companyId?: string;
  companyName?: string;
  taxCode?: string;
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

export interface RegisterPayload {
  role: RegisterRole;
  fullName: string;
  email: string;
  phone: string;
  dob?: string;
  studentCode?: string;
  companyName?: string;
  taxCode?: string;
  password: string;
}
