import { useAuth } from '@features/auth';

export function StudentDirectoryPage() {
  const { user } = useAuth();
  return (
    <section className="space-y-4">
      <h1 className="text-[24px] font-medium text-ink-primary">
        Quản lý sinh viên OJT
      </h1>
      <div className="rounded-none border border-[#111827]/[0.1] bg-surface p-6 text-[14px] text-ink-secondary">
        <p>Bộ phận: {user?.fullName}</p>
        <p className="mt-2 font-mono text-[12px] text-ink-muted">
          Quyền hiện tại: {user?.permissions.join(', ')}
        </p>
      </div>
    </section>
  );
}
