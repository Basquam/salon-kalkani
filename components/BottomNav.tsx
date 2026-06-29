"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function SunIcon() {
  return (
    <svg viewBox="0 0 22 22" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="11" cy="11" r="3.5" />
      <line x1="11" y1="1.5" x2="11" y2="3.5" />
      <line x1="11" y1="18.5" x2="11" y2="20.5" />
      <line x1="1.5" y1="11" x2="3.5" y2="11" />
      <line x1="18.5" y1="11" x2="20.5" y2="11" />
      <line x1="4.4" y1="4.4" x2="5.8" y2="5.8" />
      <line x1="16.2" y1="16.2" x2="17.6" y2="17.6" />
      <line x1="4.4" y1="17.6" x2="5.8" y2="16.2" />
      <line x1="16.2" y1="5.8" x2="17.6" y2="4.4" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 22 22" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3.5" width="18" height="16" rx="3" />
      <line x1="15" y1="1.5" x2="15" y2="5.5" />
      <line x1="7" y1="1.5" x2="7" y2="5.5" />
      <line x1="2" y1="9" x2="20" y2="9" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg viewBox="0 0 22 22" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="7" r="3" />
      <path d="M2 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M15 3a3 3 0 010 7" />
      <path d="M20 20c0-2.76-1.79-5.1-4.29-5.76" />
    </svg>
  );
}

function ShieldNavIcon() {
  return (
    <svg viewBox="0 0 22 22" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 2l7 2.8v4.8c0 4.3-2.9 7.7-7 9.4-4.1-1.7-7-5.1-7-9.4V4.8L11 2z" />
      <path d="M8.2 11.5l2 2 3.8-4" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 22 22" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9.5L11 2l8 7.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1z" />
      <path d="M8.5 21V13h5v8" />
    </svg>
  );
}

const tabs = [
  { href: "/bugun", label: "Bugün", Icon: SunIcon },
  { href: "/takvim", label: "Takvim", Icon: CalendarIcon },
  { href: "/musteriler", label: "Müşteriler", Icon: UsersIcon },
  { href: "/kalkan", label: "Kalkan", Icon: ShieldNavIcon },
  { href: "/salon", label: "Salon", Icon: HomeIcon },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-accent/[0.14] bg-surface/96 backdrop-blur-md sm:bottom-8 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-full sm:max-w-md sm:rounded-b-[32px]">
      <ul className="mx-auto flex max-w-md items-center justify-between px-2 pb-[max(env(safe-area-inset-bottom),0.625rem)] pt-2.5">
        {tabs.map((tab) => {
          const active = pathname?.startsWith(tab.href);
          return (
            <li key={tab.href} className="flex-1">
              <Link
                href={tab.href}
                className={`flex flex-col items-center gap-0.5 rounded-xl px-1 py-2 text-[10px] font-medium tracking-wide transition-all duration-200 ${
                  active
                    ? "text-accent bg-accent/[0.09]"
                    : "text-foreground/38 hover:text-foreground/60 hover:bg-accent/[0.04]"
                }`}
              >
                <span className={`transition-transform duration-200 ${active ? "scale-[1.08]" : "scale-100"}`}>
                  <tab.Icon />
                </span>
                <span>{tab.label}</span>
                {/* Active indicator dot */}
                <span
                  className={`block h-[3px] w-[3px] rounded-full transition-opacity ${
                    active ? "bg-accent opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
