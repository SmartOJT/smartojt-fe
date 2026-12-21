import { useAuth } from '@features/auth';

export function CoordinatorDashboardPage() {
  const { user } = useAuth();
  return (
    <section className="space-y-4">
      <h1 className="text-[24px] font-medium text-ink-primary">
        OJT term overview
      </h1>
      <div className="rounded-none border border-[#111827]/[0.1] bg-surface p-6 text-[14px] text-ink-secondary">
        <p>Coordinator: {user?.fullName}</p>
        <p className="mt-2 font-mono text-[12px] text-ink-muted">
          Permissions: {user?.permissions.join(', ')}
        </p>
      </div>
    </section>
  );
}
