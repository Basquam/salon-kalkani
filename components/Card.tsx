import type { ReactNode } from "react";

export default function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-accent/[0.14] bg-surface p-4 shadow-card ring-1 ring-inset ring-white/70 transition-[box-shadow] duration-200 ${className}`}
    >
      {children}
    </div>
  );
}
