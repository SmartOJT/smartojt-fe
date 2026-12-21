import { useAuth } from '@features/auth';

export function CompanyDashboardPage() {
  const { user } = useAuth();
  return (
    <section className="space-y-4">
      <h1 className="text-[24px] font-medium text-ink-primary">
        Company overview
      </h1>
      <div className="rounded-none border border-[#111827]/[0.1] bg-surface p-6 text-[14px] text-ink-secondary">
        <p>
          Company: {user?.companyName} (ID: {user?.companyId})
        </p>
        {user?.taxCode && (
          <p className="mt-1 font-mono text-[12px] text-ink-muted tabular-nums">
            Tax code: {user.taxCode}
          </p>
        )}
        <p className="mt-2 font-mono text-[12px] text-ink-muted">
          Permissions: {user?.permissions.join(', ')}
        </p>
      </div>
    </section>
  );
}
