import { useAuth } from '@features/auth';

export function MentorInternsPage() {
  const { user } = useAuth();
  return (
    <section className="space-y-4">
      <h1 className="text-[24px] font-medium text-ink-primary">
        Sinh viên được gán hướng dẫn
      </h1>
      <div className="rounded-none border border-[#111827]/[0.1] bg-surface p-6 text-[14px] text-ink-secondary">
        <p>
          Mentor: {user?.fullName} · Doanh nghiệp: {user?.companyName}
        </p>
        <p className="mt-2 font-mono text-[12px] text-ink-muted">
          Quyền hiện tại: {user?.permissions.join(', ')}
        </p>
      </div>
    </section>
  );
}
