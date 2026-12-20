import { type ComponentType } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '@features/auth';
import { ROLE_META } from '@shared/constants/roles';
import { ROUTE_PATHS } from '@app/router/route-paths';
import { cn } from '@shared/utils/cn';

export interface PortalNavItem {
  label: string;
  to: string;
  icon: ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  end?: boolean;
}

interface PortalLayoutProps {
  navItems: readonly PortalNavItem[];
}

export function PortalLayout({ navItems }: PortalLayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const roleInfo = ROLE_META[user.role];

  const handleLogout = () => {
    logout();
    navigate(ROUTE_PATHS.LOGIN, { replace: true });
  };

  return (
    <div className="flex min-h-screen bg-canvas text-ink-primary">
      <aside className="flex w-[248px] shrink-0 flex-col border-r border-[#111827]/[0.1] bg-surface">
        <div className="flex h-16 items-center gap-3 border-b border-[#111827]/[0.08] px-5">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none bg-brand font-mono text-[13px] font-medium text-white"
          >
            SO
          </span>
          <div className="min-w-0 leading-none">
            <p className="text-[15px] font-semibold text-ink-primary">SOJT</p>
            <p className="mt-1 truncate text-[12px] text-ink-muted">
              {roleInfo.label}
            </p>
          </div>
        </div>

        <nav aria-label="Điều hướng vai trò" className="flex-1 space-y-1 p-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'flex h-10 items-center gap-3 rounded-none px-3 text-[14px] transition-colors duration-150 ease-snappy',
                    isActive
                      ? 'bg-brand-subtle font-medium text-brand-ink'
                      : 'text-ink-secondary hover:bg-canvas hover:text-ink-primary'
                  )
                }
              >
                <Icon size={16} strokeWidth={1.5} className="shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-[#111827]/[0.08] p-4">
          <div className="mb-3 space-y-1">
            <p className="truncate text-[13px] font-medium text-ink-primary">
              {user.fullName}
            </p>
            <p className="truncate font-mono text-[12px] text-ink-muted">
              {user.email}
            </p>
            {user.companyName && (
              <p className="truncate text-[12px] text-brand-ink">
                Phạm vi: {user.companyName}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex h-9 w-full items-center justify-center gap-2 rounded-none border border-[#111827]/[0.16] bg-surface px-3 text-[13px] font-medium text-ink-primary transition-colors duration-150 ease-snappy hover:bg-canvas"
          >
            <LogOut size={16} strokeWidth={1.5} />
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-[#111827]/[0.08] bg-surface px-8">
          <div className="flex items-center gap-2 text-[13px] text-ink-secondary">
            <ShieldCheck size={16} strokeWidth={1.5} className="text-brand" />
            <span>Không gian {roleInfo.label}</span>
            <span className="text-ink-muted">·</span>
            <span className="font-mono text-[12px] text-ink-muted">
              Phạm vi: {user.companyName ?? roleInfo.scope}
            </span>
          </div>
          <span className="font-mono text-[12px] text-ink-muted tabular-nums">
            {user.permissions.length} quyền RBAC đang hoạt động
          </span>
        </header>

        <main className="mx-auto w-full max-w-[1440px] flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
