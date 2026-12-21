export { authApi, DEMO_ACCOUNTS } from './api/auth.api';
export type { DemoAccount } from './api/auth.api';
export { PermissionGate } from './components/PermissionGate';
export { PERMISSIONS, ROLE_PERMISSIONS } from './constants/permissions';
export type { Permission } from './constants/permissions';
export { useAuth, usePermission } from './hooks/useAuth';
export { useAuthStore } from './store/auth.store';
export type {
  AuthSession,
  AuthUser,
  LoginCredentials,
  RegisterPayload,
  RegisterRole,
} from './types/auth.types';
export {
  AUTH_REGEX,
  evaluatePasswordRules,
  validateCompanyName,
  validateConfirmPassword,
  validateDob,
  validateEmail,
  validateFullName,
  validateLoginIdentifier,
  validatePassword,
  validatePhone,
  validateStudentCode,
  validateTaxCode,
} from './utils/validation';
export type { PasswordRuleResult } from './utils/validation';
