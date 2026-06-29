import type { ReactNode } from "react";

export default function PageHeader({
  title,
  subtitle,
  date,
  badge,
}: {
  title: string;
  subtitle?: string;
  date?: string;
  badge?: ReactNode;
}) {
  return (
    <header className="px-5 pt-10 pb-4">
      {date && (
        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-foreground/30">
          {date}
        </p>
      )}
      <div className={`${date ? "mt-2" : ""} flex items-end justify-between gap-3`}>
        <h1 className="text-[28px] font-bold tracking-[-0.03em] leading-[1.1] text-foreground">
          {title}
        </h1>
        {badge && <div className="mb-0.5 shrink-0">{badge}</div>}
      </div>
      {subtitle && (
        <p className="mt-1 text-[13px] text-foreground/40">{subtitle}</p>
      )}
    </header>
  );
}
