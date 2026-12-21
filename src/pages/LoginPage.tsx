import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import {
  DEMO_ACCOUNTS,
  useAuth,
  validateLoginIdentifier,
  validatePassword,
} from '@features/auth';
import { ROUTE_PATHS } from '@app/router/route-paths';
import { ROLE_META } from '@shared/constants/roles';
import { cn } from '@shared/utils/cn';

interface FormErrors {
  username?: string;
  password?: string;
  submit?: string;
}

function GoogleMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3.02h3.88c2.27-2.09 3.54-5.17 3.54-8.89Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.95-2.91l-3.88-3.02c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.11A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.26A7.2 7.2 0 0 1 4.9 12c0-.78.14-1.54.37-2.26V6.63H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.37l4-3.11Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.78c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.63l4 3.11C6.22 6.89 8.87 4.78 12 4.78Z"
      />
    </svg>
  );
}

export function LoginPage() {
  const { user, isAuthenticated, login, loginWithStudentGoogle } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotHint, setShowForgotHint] = useState(false);
  const [showDemoAccounts, setShowDemoAccounts] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated && user) {
    return <Navigate to={ROLE_META[user.role].basePath} replace />;
  }

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const usernameError = validateLoginIdentifier(username);
    const passwordError = validatePassword(password);
    if (usernameError) next.username = usernameError;
    if (passwordError) next.password = passwordError;
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const signedInUser = await login({ username, password });
      navigate(ROLE_META[signedInUser.role].basePath, { replace: true });
    } catch (error) {
      setErrors({
        submit:
          error instanceof Error ? error.message : 'Sign in failed',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrors({});
    setIsSubmitting(true);
    try {
      const studentUser = await loginWithStudentGoogle();
      navigate(ROLE_META[studentUser.role].basePath, { replace: true });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-10 text-ink-primary">
      <div className="sojt-enter w-full max-w-[480px] rounded-none border border-[#111827]/[0.12] bg-surface p-8 shadow-[0_8px_24px_rgba(17,24,39,0.05)] sm:p-12">
        <header>
          <h1 className="text-[26px] font-medium leading-[1.2] text-ink-primary">
            Sign in
          </h1>
          <p className="mt-2 text-[14px] leading-5 text-ink-secondary">
            Use your portal credentials or student Google account
          </p>
        </header>

        <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="login-username"
              className="block text-[14px] font-medium leading-5 text-ink-primary"
            >
              Email or student code
            </label>
            <input
              id="login-username"
              name="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (errors.username || errors.submit) {
                  setErrors((prev) => ({
                    ...prev,
                    username: undefined,
                    submit: undefined,
                  }));
                }
              }}
              onBlur={() => {
                if (username.trim()) {
                  setErrors((prev) => ({
                    ...prev,
                    username: validateLoginIdentifier(username),
                  }));
                }
              }}
              placeholder="student@sojt.edu.vn or SE182041"
              aria-invalid={Boolean(errors.username)}
              aria-describedby={
                errors.username ? 'login-username-error' : undefined
              }
              className={cn(
                'h-12 w-full rounded-none border bg-surface px-4 text-[15px] text-ink-primary placeholder:text-ink-muted transition-colors duration-150 ease-snappy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25',
                errors.username
                  ? 'border-status-negative focus-visible:border-status-negative'
                  : 'border-[#111827]/[0.18] hover:border-[#111827]/[0.32] focus-visible:border-brand'
              )}
            />
            {errors.username && (
              <p
                id="login-username-error"
                className="flex items-start gap-2 text-[13px] leading-5 text-status-negative"
              >
                <AlertCircle
                  size={16}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0"
                />
                <span>{errors.username}</span>
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="login-password"
              className="block text-[14px] font-medium leading-5 text-ink-primary"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password || errors.submit) {
                    setErrors((prev) => ({
                      ...prev,
                      password: undefined,
                      submit: undefined,
                    }));
                  }
                }}
                onBlur={() => {
                  if (password) {
                    setErrors((prev) => ({
                      ...prev,
                      password: validatePassword(password),
                    }));
                  }
                }}
                placeholder="Enter password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? 'login-password-error' : undefined
                }
                className={cn(
                  'h-12 w-full rounded-none border bg-surface pl-4 pr-12 text-[15px] text-ink-primary placeholder:text-ink-muted transition-colors duration-150 ease-snappy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25',
                  errors.password
                    ? 'border-status-negative focus-visible:border-status-negative'
                    : 'border-[#111827]/[0.18] hover:border-[#111827]/[0.32] focus-visible:border-brand'
                )}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-none text-ink-muted transition-colors duration-150 ease-snappy hover:bg-canvas hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25"
              >
                {showPassword ? (
                  <EyeOff size={18} strokeWidth={1.5} />
                ) : (
                  <Eye size={18} strokeWidth={1.5} />
                )}
              </button>
            </div>

            <div className="flex items-start justify-between gap-4">
              {errors.password ? (
                <p
                  id="login-password-error"
                  className="flex items-start gap-2 text-[13px] leading-5 text-status-negative"
                >
                  <AlertCircle
                    size={16}
                    strokeWidth={1.5}
                    className="mt-0.5 shrink-0"
                  />
                  <span>{errors.password}</span>
                </p>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={() => setShowForgotHint((prev) => !prev)}
                className="shrink-0 text-[13px] font-medium text-brand transition-colors duration-150 ease-snappy hover:text-brand-hover focus-visible:outline-none focus-visible:underline"
              >
                Forgot password
              </button>
            </div>
          </div>

          {showForgotHint && (
            <div className="rounded-none border border-[#111827]/[0.1] bg-canvas px-4 py-3 text-[13px] leading-5 text-ink-secondary">
              Contact the OJT Coordinator or System Administrator to reset your
              account password
            </div>
          )}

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
            {isSubmitting ? 'Signing in' : 'Sign in'}
          </button>
        </form>

        <div className="my-6 flex items-center gap-4">
          <span className="h-px flex-1 bg-[#111827]/[0.1]" />
          <span className="text-[13px] text-ink-muted">or</span>
          <span className="h-px flex-1 bg-[#111827]/[0.1]" />
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={isSubmitting}
          className="inline-flex h-12 w-full items-center justify-center gap-3 rounded-none border border-[#111827]/[0.18] bg-surface px-5 text-[15px] font-medium text-ink-primary transition-[background-color,border-color,transform] duration-150 ease-snappy hover:border-[#111827]/[0.32] hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <GoogleMark />
          <span>Sign in with Student Google</span>
        </button>

        <div className="mt-7 border-t border-[#111827]/[0.08] pt-5 text-center text-[13px] text-ink-secondary">
          <span>New to SOJT? </span>
          <Link
            to={ROUTE_PATHS.REGISTER}
            className="font-medium text-brand transition-colors duration-150 ease-snappy hover:text-brand-hover focus-visible:outline-none focus-visible:underline"
          >
            Create an account
          </Link>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() => setShowDemoAccounts((prev) => !prev)}
          className="text-[12px] text-ink-muted transition-colors duration-150 ease-snappy hover:text-ink-primary focus-visible:outline-none focus-visible:underline"
        >
          {showDemoAccounts
            ? 'Hide sample role accounts'
            : 'Sample role accounts (6 roles)'}
        </button>

        {showDemoAccounts && (
          <div className="grid w-full max-w-[480px] grid-cols-2 gap-2 rounded-none border border-[#111827]/[0.1] bg-surface p-3 sm:grid-cols-3">
            {DEMO_ACCOUNTS.map((account) => (
              <button
                key={account.user.role}
                type="button"
                onClick={() => {
                  setUsername(account.username);
                  setPassword(account.password);
                  setErrors({});
                }}
                className="flex flex-col items-start rounded-none border border-[#111827]/[0.1] bg-canvas px-3 py-2 text-left transition-colors duration-150 ease-snappy hover:border-brand hover:bg-brand-subtle"
              >
                <span className="text-[12px] font-medium text-ink-primary">
                  {ROLE_META[account.user.role].label}
                </span>
                <span className="mt-0.5 w-full truncate font-mono text-[11px] text-ink-muted">
                  {account.username}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
