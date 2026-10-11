import { cn } from "~/lib/utils";

export function ProgressBar({
  value,
  className,
  barClassName,
}: {
  value: number; // 0-100
  className?: string;
  barClassName?: string;
}) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cn("h-2 w-full overflow-hidden rounded-full bg-paper-2", className)}
      role="progressbar"
      aria-valuenow={v}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn("h-full rounded-full bg-brand transition-[width]", barClassName)}
        style={{ width: `${v}%` }}
      />
    </div>
  );
}

/** Başarı oranına göre renk: kırmızı < 50 ≤ sarı < 75 ≤ yeşil */
export function accuracyTone(acc: number | null) {
  if (acc === null) return { text: "text-ink-3", bar: "bg-line-2", soft: "bg-paper-2" };
  if (acc < 50) return { text: "text-bad", bar: "bg-bad", soft: "bg-bad-soft" };
  if (acc < 75) return { text: "text-warn", bar: "bg-[#e0a21b]", soft: "bg-warn-soft" };
  return { text: "text-ok", bar: "bg-ok", soft: "bg-ok-soft" };
}

export function PageHeader({
  title,
  description,
  actions,
  eyebrow,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  eyebrow?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <div className="eyebrow mb-2">{eyebrow}</div>}
        <h1 className="text-[28px] leading-tight font-extrabold tracking-tight sm:text-[32px]">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-2xl text-[15px] text-ink-2">{description}</p>
        )}
      </div>
      {actions && <div className="flex shrink-0 gap-2">{actions}</div>}
    </div>
  );
}

export function EmptyState({
  title,
  children,
  action,
  className,
}: {
  title: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-dashed border-line-2 px-6 py-10 text-center",
        className,
      )}
    >
      <p className="font-bold">{title}</p>
      {children && <p className="mx-auto mt-1.5 max-w-sm text-sm text-ink-2">{children}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-block size-4 animate-spin rounded-full border-2 border-current border-r-transparent",
        className,
      )}
      aria-hidden
    />
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-xl bg-paper-2", className)} />;
}

export function ErrorBox({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-bad/30 bg-bad-soft px-4 py-3 text-sm font-medium text-bad-dark">
      {message}
    </div>
  );
}
