import { useAuth } from '@features/auth';

export function StudentDashboardPage() {
  const { user } = useAuth();
  return (
    <section className="space-y-4">
      <h1 className="text-[24px] font-medium text-ink-primary">
        Student overview
      </h1>
      <div className="rounded-none border border-[#111827]/[0.1] bg-surface p-6 text-[14px] text-ink-secondary">
        <p>
          Account: {user?.fullName} ({user?.studentCode ?? user?.email})
        </p>
        {user?.dob && (
          <p className="mt-1 font-mono text-[12px] text-ink-muted tabular-nums">
            Date of birth: {user.dob}
          </p>
        )}
        <p className="mt-2 font-mono text-[12px] text-ink-muted">
          Permissions: {user?.permissions.join(', ')}
        </p>
      </div>
    </section>
  );
}
