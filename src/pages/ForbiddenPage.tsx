import { Link, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '@features/auth';
import { ROLE_META } from '@shared/constants/roles';
import { ROUTE_PATHS } from '@app/router/route-paths';

interface ForbiddenState {
  attemptedPath?: string;
  reason?: 'role' | 'company-scope' | 'permission';
}

export function ForbiddenPage() {
  const { user } = useAuth();
  const location = useLocation();
  const state = (location.state as ForbiddenState | null) ?? null;

  const homePath = user ? ROLE_META[user.role].basePath : ROUTE_PATHS.LOGIN;
  const roleLabel = user ? ROLE_META[user.role].label : 'Chưa đăng nhập';

  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4 py-10 text-ink-primary">
      <div className="w-full max-w-[460px] rounded-none border border-[#111827]/[0.12] bg-surface p-8 sm:p-10">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-none bg-brand-subtle text-brand">
            <ShieldAlert size={18} strokeWidth={1.5} />
          </span>
          <div>
            <p className="font-mono text-[12px] text-ink-muted">Lỗi 403</p>
            <h1 className="text-[22px] font-medium leading-[1.2] text-ink-primary">
              Không có quyền truy cập
            </h1>
          </div>
        </div>

        <p className="mt-5 text-[14px] leading-6 text-ink-secondary">
          Tài khoản hiện tại thuộc vai trò <span className="font-medium text-ink-primary">{roleLabel}</span> nên không được phép mở trang này.
        </p>

        {state?.attemptedPath && (
          <div className="mt-4 rounded-none border border-[#111827]/[0.08] bg-canvas px-4 py-3 font-mono text-[12px] text-ink-muted">
            Đường dẫn bị chặn: {state.attemptedPath}
          </div>
        )}

        <div className="mt-6 flex items-center gap-3">
          <Link
            to={homePath}
            className="inline-flex h-11 items-center justify-center rounded-none bg-brand px-5 text-[14px] font-medium text-white transition-colors duration-150 ease-snappy hover:bg-brand-hover"
          >
            Quay về trang của tôi
          </Link>
        </div>
      </div>
    </main>
  );
}
