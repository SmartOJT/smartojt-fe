export const AUTH_REGEX = {
  fullName: /^\p{L}+(?:[ '-]\p{L}+)*$/u,
  email: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
  studentCode: /^[A-Z]{2,4}\d{5,8}$/,
  dob: /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/,
  phone: /^(?:\+84|0)(?:3|5|7|8|9)\d{8}$|^\+[1-9]\d{7,14}$/,
  companyName: /^[\p{L}0-9&.,'()\- ]{2,100}$/u,
  taxCode: /^\d{10}(?:-\d{3})?$/,
  password:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~])\S{8,64}$/,
} as const;

export interface PasswordRuleResult {
  key: string;
  label: string;
  passed: boolean;
}

export function evaluatePasswordRules(password: string): PasswordRuleResult[] {
  return [
    {
      key: 'length',
      label: '8–64 characters, no spaces',
      passed: password.length >= 8 && password.length <= 64 && !/\s/.test(password),
    },
    {
      key: 'upper',
      label: 'At least 1 uppercase letter (A–Z)',
      passed: /[A-Z]/.test(password),
    },
    {
      key: 'lower',
      label: 'At least 1 lowercase letter (a–z)',
      passed: /[a-z]/.test(password),
    },
    {
      key: 'digit',
      label: 'At least 1 number (0–9)',
      passed: /\d/.test(password),
    },
    {
      key: 'special',
      label: 'At least 1 special character (!@#$%...)',
      passed: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]/.test(password),
    },
  ];
}

export function validateLoginIdentifier(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Enter your email address or student code';
  }
  const isEmail = AUTH_REGEX.email.test(trimmed);
  const isStudentCode = AUTH_REGEX.studentCode.test(trimmed.toUpperCase());
  if (!isEmail && !isStudentCode) {
    return 'Enter a valid email (name@domain.com) or student code (e.g. SE182041)';
  }
  return undefined;
}

export function validateFullName(value: string, fieldLabel = 'Full name'): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return `${fieldLabel} is required`;
  }
  if (trimmed.length < 2 || trimmed.length > 60) {
    return `${fieldLabel} must be between 2 and 60 characters`;
  }
  if (!AUTH_REGEX.fullName.test(trimmed)) {
    return `${fieldLabel} can only contain letters, spaces, hyphens, or apostrophes`;
  }
  return undefined;
}

export function validateEmail(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Email address is required';
  }
  if (!AUTH_REGEX.email.test(trimmed)) {
    return 'Enter a valid email address (e.g. name@domain.com)';
  }
  return undefined;
}

export function validateDob(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Date of birth is required';
  }
  if (!AUTH_REGEX.dob.test(trimmed)) {
    return 'Date of birth must follow YYYY-MM-DD format';
  }

  const parts = trimmed.split('-').map(Number);
  const year = parts[0]!;
  const month = parts[1]!;
  const day = parts[2]!;
  const parsed = new Date(year, month - 1, day);

  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return 'Enter a valid calendar date';
  }

  const today = new Date();
  let age = today.getFullYear() - year;
  const monthDiff = today.getMonth() - (month - 1);
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < day)) {
    age -= 1;
  }

  if (age < 16 || age > 60) {
    return 'Student age must be between 16 and 60 years old';
  }
  return undefined;
}

export function validatePhone(value: string): string | undefined {
  const normalized = value.trim().replace(/[\s-]/g, '');
  if (!normalized) {
    return 'Phone number is required';
  }
  if (!AUTH_REGEX.phone.test(normalized)) {
    return 'Enter a valid phone number (e.g. 0912345678 or +84912345678)';
  }
  return undefined;
}

export function validateStudentCode(value: string): string | undefined {
  const normalized = value.trim().toUpperCase();
  if (!normalized) {
    return 'Student code is required';
  }
  if (!AUTH_REGEX.studentCode.test(normalized)) {
    return 'Use 2–4 letters followed by 5–8 digits (e.g. SE182041)';
  }
  return undefined;
}

export function validateCompanyName(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Company name is required';
  }
  if (trimmed.length < 2 || trimmed.length > 100) {
    return 'Company name must be between 2 and 100 characters';
  }
  if (!AUTH_REGEX.companyName.test(trimmed)) {
    return 'Company name contains unsupported characters';
  }
  return undefined;
}

export function validateTaxCode(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Business tax code is required';
  }
  if (!AUTH_REGEX.taxCode.test(trimmed)) {
    return 'Tax code must be 10 digits or 10 digits with a 3-digit suffix (e.g. 0101248141)';
  }
  return undefined;
}

export function validatePassword(value: string): string | undefined {
  if (!value) {
    return 'Password is required';
  }
  if (!AUTH_REGEX.password.test(value)) {
    return 'Password must be 8–64 chars with uppercase, lowercase, number, special character, and no spaces';
  }
  return undefined;
}

export function validateConfirmPassword(
  password: string,
  confirmPassword: string
): string | undefined {
  if (!confirmPassword) {
    return 'Confirm your password';
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }
  return undefined;
}
