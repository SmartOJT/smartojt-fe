import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AlertCircle, Check, Eye, EyeOff } from 'lucide-react';
import {
  evaluatePasswordRules,
  useAuth,
  validateCompanyName,
  validateConfirmPassword,
  validateDob,
  validateEmail,
  validateFullName,
  validatePassword,
  validatePhone,
  validateStudentCode,
  validateTaxCode,
  type RegisterRole,
} from '@features/auth';
import { ROUTE_PATHS } from '@app/router/route-paths';
import { ROLE_META } from '@shared/constants/roles';
import { cn } from '@shared/utils/cn';

interface RegisterFormValues {
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  studentCode: string;
  companyName: string;
  taxCode: string;
  password: string;
  confirmPassword: string;
}

type RegisterField = keyof RegisterFormValues;
type RegisterErrors = Partial<Record<RegisterField | 'submit', string>>;

const INITIAL_VALUES: RegisterFormValues = {
  fullName: '',
  email: '',
  phone: '',
  dob: '',
  studentCode: '',
  companyName: '',
  taxCode: '',
  password: '',
  confirmPassword: '',
};

const ROLE_TABS: ReadonlyArray<{ id: RegisterRole; label: string }> = [
  { id: 'student', label: 'Student' },
  { id: 'company', label: 'Company' },
];

export function RegisterPage() {
  const { user, isAuthenticated, register } = useAuth();
  const navigate = useNavigate();

  const [activeRole, setActiveRole] = useState<RegisterRole>('student');
  const [values, setValues] = useState<RegisterFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated && user) {
    return <Navigate to={ROLE_META[user.role].basePath} replace />;
  }

  const passwordRules = evaluatePasswordRules(values.password);

  const validateField = (
    field: RegisterField,
    nextValues: RegisterFormValues,
    role: RegisterRole
  ): string | undefined => {
    switch (field) {
      case 'fullName':
        return validateFullName(
          nextValues.fullName,
          role === 'student' ? 'Full name' : 'Representative name'
        );
      case 'email':
        return validateEmail(nextValues.email);
      case 'phone':
        return validatePhone(nextValues.phone);
      case 'dob':
        return role === 'student' ? validateDob(nextValues.dob) : undefined;
      case 'studentCode':
        return role === 'student'
          ? validateStudentCode(nextValues.studentCode)
          : undefined;
      case 'companyName':
        return role === 'company'
          ? validateCompanyName(nextValues.companyName)
          : undefined;
      case 'taxCode':
        return role === 'company'
          ? validateTaxCode(nextValues.taxCode)
          : undefined;
      case 'password':
        return validatePassword(nextValues.password);
      case 'confirmPassword':
        return validateConfirmPassword(
          nextValues.password,
          nextValues.confirmPassword
        );
    }
  };

  const validateAll = (
    nextValues: RegisterFormValues,
    role: RegisterRole
  ): RegisterErrors => {
    const fields: RegisterField[] =
      role === 'student'
        ? [
            'fullName',
            'studentCode',
            'dob',
            'email',
            'phone',
            'password',
            'confirmPassword',
          ]
        : [
            'companyName',
            'taxCode',
            'fullName',
            'email',
            'phone',
            'password',
            'confirmPassword',
          ];

    const nextErrors: RegisterErrors = {};
    for (const field of fields) {
      const error = validateField(field, nextValues, role);
      if (error) nextErrors[field] = error;
    }
    return nextErrors;
  };

  const handleRoleSwitch = (nextRole: RegisterRole) => {
    if (nextRole === activeRole) return;
    setActiveRole(nextRole);
    setErrors({});
  };

  const handleChange = (field: RegisterField, nextValue: string) => {
    const nextValues = { ...values, [field]: nextValue };
    setValues(nextValues);

    setErrors((prev) => {
      const updated = { ...prev, submit: undefined };
      if (prev[field]) {
        updated[field] = validateField(field, nextValues, activeRole);
      }
      if (field === 'password' && prev.confirmPassword) {
        updated.confirmPassword = validateConfirmPassword(
          nextValue,
          nextValues.confirmPassword
        );
      }
      return updated;
    });
  };

  const handleBlur = (field: RegisterField) => {
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, values, activeRole),
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateAll(values, activeRole);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const createdUser = await register({
        role: activeRole,
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        dob: activeRole === 'student' ? values.dob : undefined,
        studentCode:
          activeRole === 'student'
            ? values.studentCode.trim().toUpperCase()
            : undefined,
        companyName: activeRole === 'company' ? values.companyName : undefined,
        taxCode: activeRole === 'company' ? values.taxCode : undefined,
        password: values.password,
      });
      navigate(ROLE_META[createdUser.role].basePath, { replace: true });
    } catch (error) {
      setErrors({
        submit:
          error instanceof Error ? error.message : 'Registration failed',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (hasError: boolean) =>
    cn(
      'h-11 w-full rounded-none border bg-surface px-4 text-[14px] text-ink-primary placeholder:text-ink-muted transition-colors duration-150 ease-snappy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25',
      hasError
        ? 'border-status-negative focus-visible:border-status-negative'
        : 'border-[#111827]/[0.18] hover:border-[#111827]/[0.32] focus-visible:border-brand'
    );

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-10 text-ink-primary">
      <div className="sojt-enter w-full max-w-[540px] rounded-none border border-[#111827]/[0.12] bg-surface p-8 shadow-[0_8px_24px_rgba(17,24,39,0.05)] sm:p-12">
        <header>
          <h1 className="text-[26px] font-medium leading-[1.2] text-ink-primary">
            Create account
          </h1>
          <p className="mt-2 text-[14px] leading-5 text-ink-secondary">
            Select your account type to register for the OJT portal
          </p>
        </header>

        {/* Sharp 2-tab role switcher: Student | Company */}
        <div
          role="tablist"
          aria-label="Account type"
          className="mt-6 grid grid-cols-2 border border-[#111827]/[0.16] bg-canvas p-1"
        >
          {ROLE_TABS.map((tab) => {
            const selected = activeRole === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleRoleSwitch(tab.id)}
                className={cn(
                  'h-10 rounded-none px-4 text-[14px] font-medium transition-colors duration-150 ease-snappy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30',
                  selected
                    ? 'bg-brand text-white'
                    : 'bg-transparent text-ink-secondary hover:text-ink-primary'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {activeRole === 'student' ? (
            <>
              <div className="space-y-2">
                <label
                  htmlFor="reg-fullname"
                  className="block text-[13px] font-medium leading-5 text-ink-primary"
                >
                  Full name
                </label>
                <input
                  id="reg-fullname"
                  type="text"
                  autoComplete="name"
                  value={values.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  onBlur={() => handleBlur('fullName')}
                  placeholder="Nguyen Minh Khang"
                  aria-invalid={Boolean(errors.fullName)}
                  className={inputClass(Boolean(errors.fullName))}
                />
                {errors.fullName && (
                  <p className="flex items-start gap-2 text-[12px] leading-4 text-status-negative">
                    <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="reg-student-code"
                    className="block text-[13px] font-medium leading-5 text-ink-primary"
                  >
                    Student code
                  </label>
                  <input
                    id="reg-student-code"
                    type="text"
                    value={values.studentCode}
                    onChange={(e) =>
                      handleChange('studentCode', e.target.value.toUpperCase())
                    }
                    onBlur={() => handleBlur('studentCode')}
                    placeholder="SE182041"
                    aria-invalid={Boolean(errors.studentCode)}
                    className={cn(
                      inputClass(Boolean(errors.studentCode)),
                      'font-mono uppercase'
                    )}
                  />
                  {errors.studentCode && (
                    <p className="flex items-start gap-2 text-[12px] leading-4 text-status-negative">
                      <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" />
                      <span>{errors.studentCode}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="reg-dob"
                    className="block text-[13px] font-medium leading-5 text-ink-primary"
                  >
                    Date of birth
                  </label>
                  <input
                    id="reg-dob"
                    type="date"
                    value={values.dob}
                    onChange={(e) => handleChange('dob', e.target.value)}
                    onBlur={() => handleBlur('dob')}
                    aria-invalid={Boolean(errors.dob)}
                    className={cn(
                      inputClass(Boolean(errors.dob)),
                      'font-mono tabular-nums'
                    )}
                  />
                  {errors.dob && (
                    <p className="flex items-start gap-2 text-[12px] leading-4 text-status-negative">
                      <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" />
                      <span>{errors.dob}</span>
                    </p>
                  )}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <label
                  htmlFor="reg-company-name"
                  className="block text-[13px] font-medium leading-5 text-ink-primary"
                >
                  Company name
                </label>
                <input
                  id="reg-company-name"
                  type="text"
                  autoComplete="organization"
                  value={values.companyName}
                  onChange={(e) => handleChange('companyName', e.target.value)}
                  onBlur={() => handleBlur('companyName')}
                  placeholder="FPT Software"
                  aria-invalid={Boolean(errors.companyName)}
                  className={inputClass(Boolean(errors.companyName))}
                />
                {errors.companyName && (
                  <p className="flex items-start gap-2 text-[12px] leading-4 text-status-negative">
                    <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" />
                    <span>{errors.companyName}</span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="reg-tax-code"
                    className="block text-[13px] font-medium leading-5 text-ink-primary"
                  >
                    Business tax code
                  </label>
                  <input
                    id="reg-tax-code"
                    type="text"
                    value={values.taxCode}
                    onChange={(e) => handleChange('taxCode', e.target.value)}
                    onBlur={() => handleBlur('taxCode')}
                    placeholder="0101248141"
                    aria-invalid={Boolean(errors.taxCode)}
                    className={cn(
                      inputClass(Boolean(errors.taxCode)),
                      'font-mono tabular-nums'
                    )}
                  />
                  {errors.taxCode && (
                    <p className="flex items-start gap-2 text-[12px] leading-4 text-status-negative">
                      <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" />
                      <span>{errors.taxCode}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="reg-rep-name"
                    className="block text-[13px] font-medium leading-5 text-ink-primary"
                  >
                    Representative name
                  </label>
                  <input
                    id="reg-rep-name"
                    type="text"
                    autoComplete="name"
                    value={values.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    onBlur={() => handleBlur('fullName')}
                    placeholder="Tran Quang Huy"
                    aria-invalid={Boolean(errors.fullName)}
                    className={inputClass(Boolean(errors.fullName))}
                  />
                  {errors.fullName && (
                    <p className="flex items-start gap-2 text-[12px] leading-4 text-status-negative">
                      <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>
              </div>
            </>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="reg-email"
                className="block text-[13px] font-medium leading-5 text-ink-primary"
              >
                {activeRole === 'student' ? 'Student email' : 'Work email'}
              </label>
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => handleChange('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                placeholder={
                  activeRole === 'student'
                    ? 'student@sojt.edu.vn'
                    : 'hr@company.com'
                }
                aria-invalid={Boolean(errors.email)}
                className={inputClass(Boolean(errors.email))}
              />
              {errors.email && (
                <p className="flex items-start gap-2 text-[12px] leading-4 text-status-negative">
                  <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="reg-phone"
                className="block text-[13px] font-medium leading-5 text-ink-primary"
              >
                Phone number
              </label>
              <input
                id="reg-phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                onBlur={() => handleBlur('phone')}
                placeholder="0912345678"
                aria-invalid={Boolean(errors.phone)}
                className={cn(
                  inputClass(Boolean(errors.phone)),
                  'font-mono tabular-nums'
                )}
              />
              {errors.phone && (
                <p className="flex items-start gap-2 text-[12px] leading-4 text-status-negative">
                  <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="reg-password"
              className="block text-[13px] font-medium leading-5 text-ink-primary"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={values.password}
                onChange={(e) => handleChange('password', e.target.value)}
                onBlur={() => handleBlur('password')}
                placeholder="Create a strong password"
                aria-invalid={Boolean(errors.password)}
                className={cn(inputClass(Boolean(errors.password)), 'pr-12')}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-none text-ink-muted transition-colors duration-150 ease-snappy hover:bg-canvas hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25"
              >
                {showPassword ? (
                  <EyeOff size={16} strokeWidth={1.5} />
                ) : (
                  <Eye size={16} strokeWidth={1.5} />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="flex items-start gap-2 text-[12px] leading-4 text-status-negative">
                <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" />
                <span>{errors.password}</span>
              </p>
            )}

            <ul
              aria-label="Password requirements"
              className="grid grid-cols-1 gap-2 border border-[#111827]/[0.08] bg-canvas px-3 py-3 sm:grid-cols-2"
            >
              {passwordRules.map((rule) => (
                <li
                  key={rule.key}
                  className={cn(
                    'flex items-center gap-2 text-[12px] leading-4',
                    rule.passed ? 'text-status-positive' : 'text-ink-muted'
                  )}
                >
                  {rule.passed ? (
                    <Check size={16} strokeWidth={1.5} className="shrink-0" />
                  ) : (
                    <span className="inline-block h-1.5 w-1.5 shrink-0 bg-[#111827]/25" />
                  )}
                  <span>{rule.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="reg-confirm-password"
              className="block text-[13px] font-medium leading-5 text-ink-primary"
            >
              Confirm password
            </label>
            <div className="relative">
              <input
                id="reg-confirm-password"
                type={showConfirmPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={values.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                onBlur={() => handleBlur('confirmPassword')}
                placeholder="Re-enter password"
                aria-invalid={Boolean(errors.confirmPassword)}
                className={cn(
                  inputClass(Boolean(errors.confirmPassword)),
                  'pr-12'
                )}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword
                    ? 'Hide confirm password'
                    : 'Show confirm password'
                }
                className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-none text-ink-muted transition-colors duration-150 ease-snappy hover:bg-canvas hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25"
              >
                {showConfirmPassword ? (
                  <EyeOff size={16} strokeWidth={1.5} />
                ) : (
                  <Eye size={16} strokeWidth={1.5} />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="flex items-start gap-2 text-[12px] leading-4 text-status-negative">
                <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" />
                <span>{errors.confirmPassword}</span>
              </p>
            )}
          </div>

          {errors.submit && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-none border border-status-negative/25 bg-[#fef2f2] px-4 py-3 text-[13px] leading-5 text-status-negative"
            >
              <AlertCircle
                size={16}
                strokeWidth={1.5}
                className="mt-0.5 shrink-0"
              />
              <span>{errors.submit}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-none bg-brand px-5 text-[15px] font-medium text-white transition-[background-color,transform,opacity] duration-150 ease-snappy hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:ring-offset-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting
              ? 'Creating account'
              : activeRole === 'student'
                ? 'Register as Student'
                : 'Register as Company'}
          </button>
        </form>

        <div className="mt-6 border-t border-[#111827]/[0.08] pt-5 text-center text-[13px] text-ink-secondary">
          <span>Already have an account? </span>
          <Link
            to={ROUTE_PATHS.LOGIN}
            className="font-medium text-brand transition-colors duration-150 ease-snappy hover:text-brand-hover focus-visible:outline-none focus-visible:underline"
          >
            Sign in
          </Link>
        </div>
      </div>
    </main>
  );
}
