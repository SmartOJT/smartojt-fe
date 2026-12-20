import { Link } from 'react-router-dom';
import { useAuth } from '@features/auth';
import { ROLE_META } from '@shared/constants/roles';
import { ROUTE_PATHS } from '@app/router/route-paths';

export function NotFoundPage() {
  const { user } = useAuth();
  const homePath = user ? ROLE_META[user.role].basePath : ROUTE_PATHS.LOGIN;

  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4 py-10 text-ink-primary">
      <div className="w-full max-w-[440px] rounded-none border border-[#111827]/[0.12] bg-surface p-8 sm:p-10">
        <p className="font-mono text-[12px] text-ink-muted">Lỗi 404</p>
        <h1 className="mt-2 text-[22px] font-medium leading-[1.2] text-ink-primary">
          Không tìm thấy trang
        </h1>
        <p className="mt-3 text-[14px] leading-6 text-ink-secondary">
          Đường dẫn bạn truy cập không tồn tại trong hệ thống SOJT.
        </p>
        <div className="mt-6">
          <Link
            to={homePath}
            className="inline-flex h-11 items-center justify-center rounded-none bg-brand px-5 text-[14px] font-medium text-white transition-colors duration-150 ease-snappy hover:bg-brand-hover"
          >
            Về trang chính
          </Link>
        </div>
      </div>
    </main>
  );
}
