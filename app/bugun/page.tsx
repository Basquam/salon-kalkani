"use client";

import { useState } from "react";
import Link from "next/link";
import { salon, todaySummary } from "@/lib/mock-data";
import MessageShareSheet from "@/components/MessageShareSheet";

function ShieldIcon({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.5l7.5 3v5.2c0 4.7-3.1 8.4-7.5 10.3-4.4-1.9-7.5-5.6-7.5-10.3V5.5l7.5-3z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8.7 12.2l2.2 2.2 4.4-4.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClockIcon({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <circle cx="8" cy="8" r="6" />
      <path d="M8 4.5V8l2.5 2" />
    </svg>
  );
}

type ActionItem = {
  id: string;
  urgency: "high" | "medium";
  title: string;
  detail: string;
  actionHint: string;
} & (
  | { kind: "link"; href: string; ctaLabel: string }
  | { kind: "button"; ctaLabel: string; doneLabel: string }
);

const ACTION_ITEMS: ActionItem[] = [
  {
    id: "risky-appt",
    urgency: "high",
    title: "14:30 randevusu riskli",
    detail: "Elif Yıldız — son 3 randevudan 2'sine gelmedi",
    actionHint: "Onay mesajı göndererek iptal riskini azalt",
    kind: "link",
    href: "/kalkan",
    ctaLabel: "Kalkan'a git",
  },
  {
    id: "empty-slot",
    urgency: "high",
    title: "16:00 boş saat oluşabilir",
    detail: "Slot iptal riski var — 3 yedek müşteri mevcut",
    actionHint: "Şimdi harekete geç, 450 TL kaybı önle",
    kind: "link",
    href: "/takvim",
    ctaLabel: "Takvimde gör",
  },
  {
    id: "deposit",
    urgency: "medium",
    title: "Kapora önerilen randevu",
    detail: "Derya Şahin — 13:30 Cilt bakımı · 650 TL",
    actionHint: "Kapora isteyerek geliri güvence altına al",
    kind: "link",
    href: "/kalkan",
    ctaLabel: "Kalkan'a git",
  },
  {
    id: "tomorrow-reminder",
    urgency: "medium",
    title: "Yarın için hatırlatma bekliyor",
    detail: "2 müşteriye onay mesajı henüz gönderilmedi",
    actionHint: "Erken hatırlatma no-show riskini düşürür",
    kind: "button",
    ctaLabel: "Hatırlatma hazırla",
    doneLabel: "Hazırlandı",
  },
];

const WORKFLOW_STEPS = [
  { step: "01", title: "Riski gör",            cta: "Kalkan",     href: "/kalkan"     },
  { step: "02", title: "Boş saati koru",        cta: "Takvim",     href: "/takvim"     },
  { step: "03", title: "Müşteriyi değerlendir", cta: "Müşteriler", href: "/musteriler" },
  { step: "04", title: "Mesajı hazırla",        cta: "Salon",      href: "/salon"      },
] as const;

function ActionCard({
  item,
  done,
  onDone,
}: {
  item: ActionItem;
  done: boolean;
  onDone: () => void;
}) {
  const isHigh = item.urgency === "high";
  return (
    <div
      className={`flex items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3.5 ring-1 ring-inset ring-white/70 transition-all duration-200 ${
        isHigh
          ? "border-danger/25 shadow-[0_2px_10px_rgba(192,50,74,0.09)] hover:shadow-[0_4px_16px_rgba(192,50,74,0.14)]"
          : "border-accent/[0.18] shadow-[0_2px_8px_rgba(42,21,32,0.06)] hover:shadow-[0_4px_14px_rgba(42,21,32,0.10)]"
      }`}
      style={{ background: isHigh ? "#fff5f7" : "var(--color-surface)" }}
    >
      {/* Circle icon */}
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[14px] font-bold text-white ${
          isHigh
            ? "bg-danger shadow-[0_2px_8px_rgba(192,50,74,0.32)]"
            : "bg-accent shadow-[0_2px_8px_rgba(176,90,114,0.28)]"
        }`}
      >
        {isHigh ? "!" : "›"}
      </div>

      {/* Text */}
      <div className="min-w-0 flex-1">
        <p className={`text-[12px] font-bold leading-snug ${isHigh ? "text-danger" : "text-foreground"}`}>
          {item.title}
        </p>
        <p className="mt-0.5 text-[11px] leading-snug text-foreground/45">{item.detail}</p>
      </div>

      {/* Pill CTA */}
      {item.kind === "link" ? (
        <Link
          href={item.href}
          className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold text-white transition-all active:scale-[0.97] ${
            isHigh
              ? "bg-danger shadow-[0_2px_8px_rgba(192,50,74,0.30)]"
              : "bg-accent shadow-[0_2px_8px_rgba(176,90,114,0.24)]"
          }`}
        >
          {item.ctaLabel}
        </Link>
      ) : done ? (
        <span className="inline-flex shrink-0 items-center rounded-full border border-success/25 bg-success/[0.07] px-3 py-1.5 text-[11px] font-semibold text-success">
          {item.doneLabel}
        </span>
      ) : (
        <button
          type="button"
          onClick={onDone}
          className="shrink-0 whitespace-nowrap rounded-full bg-accent px-3 py-1.5 text-[11px] font-bold text-white shadow-[0_2px_8px_rgba(176,90,114,0.24)] transition-all active:scale-[0.97]"
        >
          {item.ctaLabel}
        </button>
      )}
    </div>
  );
}

export default function BugunPage() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [sheetOpen, setSheetOpen] = useState(false);

  const date = new Date().toLocaleDateString("tr-TR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="flex flex-1 flex-col">

      {/* ── Header — serif salon name, date, active pill ────────────────── */}
      <header
        className="px-5 pt-10 pb-5"
        style={{ background: "linear-gradient(160deg, #f8dde4 0%, #eedbc6 55%, #f5e8d8 100%)" }}
      >
        <div className="flex items-start justify-between gap-2">
          <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-foreground/45">
            {date}
          </p>
          <div className="flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 shadow-[0_2px_10px_rgba(176,90,114,0.28)]">
            <ShieldIcon className="h-3 w-3 text-white" />
            <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-white">
              Kalkan Aktif
            </span>
          </div>
        </div>
        <h1
          className="mt-2 text-[26px] font-bold leading-[1.1] tracking-[-0.01em] text-foreground"
          style={{ fontFamily: "Georgia, serif" }}
        >
          {salon.name}
        </h1>
      </header>

      <div className="flex flex-col gap-4 px-4 pb-6 pt-4">

        {/* ── KPI pair — two separate floating cards ─────────────────────── */}
        <div className="grid grid-cols-2 gap-2.5">
          <div
            className="overflow-hidden rounded-2xl border border-success/[0.28] p-4 shadow-[0_2px_8px_rgba(138,96,48,0.10)] ring-1 ring-inset ring-white/80"
            style={{ background: "#fdf8f0" }}
          >
            <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-success/70">
              Korunan Gelir
            </p>
            <p className="mt-3 text-[28px] font-extrabold leading-none tabular-nums tracking-[-0.04em] text-success">
              {todaySummary.protectedRevenueTl.toLocaleString("tr-TR")}
            </p>
            <p className="mt-1 text-[10px] font-medium text-success/55">Türk Lirası</p>
          </div>
          <div
            className="overflow-hidden rounded-2xl border border-danger/[0.26] p-4 shadow-[0_2px_8px_rgba(192,50,74,0.09)] ring-1 ring-inset ring-white/80"
            style={{ background: "#fff5f7" }}
          >
            <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-danger/70">
              Kayıp Riski
            </p>
            <p className="mt-3 text-[28px] font-extrabold leading-none tabular-nums tracking-[-0.04em] text-danger">
              {todaySummary.estimatedLostRevenueTl.toLocaleString("tr-TR")}
            </p>
            <p className="mt-1 text-[10px] font-medium text-danger/55">Türk Lirası</p>
          </div>
        </div>

        {/* ── Stat chips row ────────────────────────────────────────────── */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="flex items-center gap-1 rounded-full border border-success/25 bg-success/[0.08] px-2.5 py-1 text-[11px] font-semibold text-success">
            {todaySummary.confirmedAppointments} onaylandı
          </span>
          <span className="flex items-center gap-1 rounded-full border border-danger/25 bg-danger/[0.07] px-2.5 py-1 text-[11px] font-semibold text-danger">
            {todaySummary.riskyCustomers} riskli
          </span>
          <span className="flex items-center gap-1 rounded-full border border-accent/25 bg-accent/[0.07] px-2.5 py-1 text-[11px] font-semibold text-accent">
            {todaySummary.waitingConfirmations} bekliyor
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-foreground/10 bg-foreground/[0.04] px-2.5 py-1 text-[11px] font-semibold text-foreground/45">
            <ClockIcon className="h-3 w-3" />
            4 sa kazanıldı
          </span>
        </div>

        {/* ── Thin divider ──────────────────────────────────────────────── */}
        <div className="h-px bg-accent/[0.10]" />

        {/* ── Koruma Akışı — compact rows, no descriptions ───────────────── */}
        <section>
          <h2 className="mb-2.5 px-1 text-[9px] font-bold uppercase tracking-[0.18em] text-accent/55">
            Koruma Akışı
          </h2>
          <div className="overflow-hidden rounded-2xl border border-accent/[0.14] bg-surface shadow-card ring-1 ring-inset ring-white/70 divide-y divide-accent/[0.08]">
            {WORKFLOW_STEPS.map((s, i) => (
              <Link
                key={s.step}
                href={s.href}
                className="group flex items-center gap-3 px-4 py-3.5 transition-colors duration-150 hover:bg-accent/[0.03] active:scale-[0.99]"
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold tabular-nums transition-all ${
                    i === 0
                      ? "bg-accent text-white shadow-[0_1px_6px_rgba(176,90,114,0.30)]"
                      : "bg-accent/[0.09] text-accent/55"
                  }`}
                >
                  {s.step}
                </span>
                <p className="flex-1 text-[13px] font-semibold text-foreground">
                  {s.title}
                </p>
                <span className="shrink-0 text-[11px] font-semibold text-accent/65 transition-transform duration-150 group-hover:translate-x-0.5">
                  {s.cta} →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Acil Aksiyonlar ─────────────────────────────────────────── */}
        <section className="flex flex-col gap-2">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-[9px] font-bold uppercase tracking-[0.18em] text-accent/55">
              Acil Aksiyonlar
            </h2>
            <Link
              href="/kalkan"
              className="text-[11px] font-semibold text-accent hover:text-accent/70"
            >
              Tümüne git →
            </Link>
          </div>
          {ACTION_ITEMS.map((item) => (
            <ActionCard
              key={item.id}
              item={item}
              done={!!done[item.id]}
              onDone={() => {
                if (item.id === "tomorrow-reminder") {
                  setSheetOpen(true);
                } else {
                  setDone((prev) => ({ ...prev, [item.id]: true }));
                }
              }}
            />
          ))}
        </section>

        {/* ── Demo card ─────────────────────────────────────────────────── */}
        <div className="overflow-hidden rounded-2xl border border-accent/[0.12] bg-surface-muted/60 px-4 py-3.5 shadow-card ring-1 ring-inset ring-white/60">
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-accent/45">
            60 Saniyelik Demo
          </p>
          <p className="mt-1.5 text-[12px] leading-relaxed text-foreground/48">
            Salon sahibine önce bugünkü riski, sonra gelir korumasını ve
            müşteri güven skorunu göster.
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-1">
            {["Bugün", "Kalkan", "Takvim", "Müşteriler", "Salon"].map((s, i, arr) => (
              <span key={s} className="flex items-center gap-1">
                <span className="rounded-full bg-accent/[0.07] px-2 py-0.5 text-[10px] font-medium text-accent/70 ring-1 ring-accent/[0.15]">
                  {s}
                </span>
                {i < arr.length - 1 && (
                  <span className="text-[10px] text-foreground/22">→</span>
                )}
              </span>
            ))}
          </div>
          <Link
            href="/kalkan"
            className="mt-3 inline-block text-[12px] font-semibold text-accent hover:text-accent/70"
          >
            Kalkan'dan başla →
          </Link>
        </div>
      </div>

      <MessageShareSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onSent={() => setDone((prev) => ({ ...prev, "tomorrow-reminder": true }))}
        messageType="reminder"
      />
    </div>
  );
}
