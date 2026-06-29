"use client";

import { use, useState } from "react";
import Link from "next/link";
import { customers, type TrustStatus } from "@/lib/mock-data";
import MessageShareSheet, { type SheetProps } from "@/components/MessageShareSheet";
import { LABEL_TO_MSG_TYPE, type MessageType } from "@/lib/messages";

type Tone = "danger" | "accent" | "success" | "neutral";

function Badge({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  const styles: Record<Tone, string> = {
    danger:  "border border-danger/30  bg-danger/[0.07]  text-danger",
    accent:  "border border-accent/25  bg-accent/[0.07]  text-accent",
    success: "border border-success/25 bg-success/[0.07] text-success",
    neutral: "border border-foreground/12 bg-foreground/[0.04] text-foreground/45",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles[tone]}`}>
      {children}
    </span>
  );
}

const statusConfig: Record<TrustStatus, { label: string; tone: Tone; explanation: string }> = {
  guvenilir:      { label: "Güvenilir",      tone: "success", explanation: "Randevulara düzenli katılıyor. Düşük risk." },
  dikkat:         { label: "Dikkat",          tone: "accent",  explanation: "Son dönemde değişkenlik var. Onay mesajı önerilir." },
  riskli:         { label: "Riskli",          tone: "danger",  explanation: "Kapora ve onay mesajı kesinlikle önerilir." },
  kaporaOnerilir: { label: "Kapora önerilir", tone: "accent",  explanation: "Yoğun saatlerde kapora alınması önerilir." },
};

function historyResultTone(result: string): Tone {
  if (result === "Geldi") return "success";
  if (result === "Gelmedi") return "danger";
  return "accent";
}

function historyDotClass(result: string): string {
  if (result === "Geldi") return "bg-success shadow-[0_0_0_3px_rgba(138,96,48,0.12)]";
  if (result === "Gelmedi") return "bg-danger shadow-[0_0_0_3px_rgba(192,50,74,0.12)]";
  return "bg-accent/60";
}

const ACTIONS = [
  { key: "onay",       label: "Onay mesajı gönder",  doneLabel: "Onay gönderildi"       },
  { key: "kapora",     label: "Kapora iste",          doneLabel: "Kapora istendi"         },
  { key: "hatirlatma", label: "Hatırlatma gönder",    doneLabel: "Hatırlatma gönderildi" },
];

export default function MusteriDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const customer = customers.find((c) => c.id === id);
  const [doneActions, setDoneActions] = useState<Record<string, boolean>>({});
  const [sheet, setSheet] = useState<Omit<SheetProps, "open" | "onClose" | "onSent"> | null>(null);

  if (!customer) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-full"
          style={{ background: "linear-gradient(135deg, #f8dde4 0%, #eedbc6 100%)" }}
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-accent/60" aria-hidden="true">
            <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M5 19c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <p className="text-[16px] font-bold text-foreground">Müşteri bulunamadı</p>
          <p className="mt-1 text-[13px] text-foreground/50">Bu profil mevcut değil veya silinmiş olabilir.</p>
        </div>
        <Link
          href="/musteriler"
          className="rounded-xl bg-accent px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_2px_10px_rgba(176,90,114,0.25)] transition-all hover:bg-accent/90 active:scale-[0.97]"
        >
          ← Müşterilere dön
        </Link>
      </div>
    );
  }

  const config = statusConfig[customer.trustStatus];
  const isRisky = customer.trustStatus === "riskli" || customer.trustStatus === "kaporaOnerilir";

  const scoreColorClass =
    customer.trustScore >= 80
      ? "text-success"
      : customer.trustScore >= 60
        ? "text-accent"
        : "text-danger";

  const primaryAction =
    ACTIONS.find((a) => a.label === customer.actionLabel) ?? ACTIONS[0];
  const secondaryActions = ACTIONS.filter((a) => a.key !== primaryAction.key);

  return (
    <div className="flex flex-1 flex-col">

      {/* ── Header — rose-to-champagne ──────────────────────────────── */}
      <header
        className="px-5 pt-10 pb-5"
        style={{ background: "linear-gradient(160deg, #f8dde4 0%, #eedbc6 55%, #f5e8d8 100%)" }}
      >
        <Link
          href="/musteriler"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent/60 hover:text-accent transition-colors mb-3"
        >
          ← Müşteriler
        </Link>

        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent/55">
          Müşteri profili
        </p>

        <div className="mt-2 flex items-start justify-between gap-2">
          <h1 className="text-[26px] font-bold tracking-[-0.03em] leading-[1.1] text-foreground">
            {customer.name}
          </h1>
          <Badge tone={config.tone}>{config.label}</Badge>
        </div>

        {/* Metadata chips */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="rounded-full border border-foreground/[0.10] bg-white/50 px-2.5 py-0.5 text-[11px] text-foreground/55">
            {customer.phone}
          </span>
          <span className="rounded-full border border-accent/[0.16] bg-white/50 px-2.5 py-0.5 text-[11px] text-foreground/55">
            Son: {customer.lastService}
          </span>
          {customer.packageInfo && (
            <span className="rounded-full border border-success/25 bg-success/[0.08] px-2.5 py-0.5 text-[11px] font-semibold text-success">
              Paket müşterisi
            </span>
          )}
        </div>
      </header>

      <div className="flex flex-col gap-4 px-4 pb-6 pt-4">

        {/* ── Risk notice ──────────────────────────────────────────────── */}
        {isRisky && (
          <div
            className="overflow-hidden rounded-2xl border border-danger/[0.20] bg-danger/[0.03] ring-1 ring-inset ring-white/70"
            style={{ borderLeft: "4px solid var(--color-danger)" }}
          >
            <div className="px-4 py-3">
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-danger/60">
                Risk Uyarısı
              </p>
              <p className="text-[13px] font-semibold leading-snug text-danger/85">
                {customer.note}
              </p>
            </div>
          </div>
        )}

        {/* ── Trust score card ─────────────────────────────────────────── */}
        <div className="overflow-hidden rounded-2xl border border-accent/[0.20] shadow-[0_4px_20px_rgba(42,21,32,0.09)] ring-1 ring-inset ring-white/70">

          {/* Gradient strip */}
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{ background: "linear-gradient(135deg, #f8dde4 0%, #eedbc6 70%, #f5e8d8 100%)" }}
          >
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-foreground/55">
              Güven Skoru
            </p>
            <Badge tone={config.tone}>{config.label}</Badge>
          </div>

          {/* Score + stats */}
          <div className="bg-surface px-4 pt-4 pb-4">
            <div className="flex items-baseline gap-2">
              <span className={`text-[52px] font-bold leading-none tabular-nums tracking-[-0.05em] ${scoreColorClass}`}>
                {customer.trustScore}
              </span>
              <span className="text-[16px] font-medium text-foreground/28">/ 100</span>
            </div>
            <p className="mt-1.5 text-[12px] leading-snug text-foreground/50">
              {config.explanation}
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="flex flex-col gap-1 rounded-xl border border-danger/[0.18] bg-danger/[0.04] px-3 py-2.5">
                <p className="text-[22px] font-bold leading-none tabular-nums tracking-[-0.02em] text-danger">
                  {customer.noShowCount}
                </p>
                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-danger/55 leading-tight">
                  Gelmedi
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-xl border border-accent/[0.18] bg-accent/[0.04] px-3 py-2.5">
                <p className="text-[22px] font-bold leading-none tabular-nums tracking-[-0.02em] text-accent">
                  {customer.lastMinuteCancelCount}
                </p>
                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-accent/55 leading-tight">
                  Son dk.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-xl border border-success/[0.18] bg-success/[0.04] px-3 py-2.5">
                <p className="text-[22px] font-bold leading-none tabular-nums tracking-[-0.02em] text-success">
                  {customer.confirmedCount}
                </p>
                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-success/55 leading-tight">
                  Onaylı
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Randevu geçmişi ──────────────────────────────────────────── */}
        <section className="flex flex-col gap-2">
          <h2 className="px-1 text-[9px] font-bold uppercase tracking-[0.18em] text-accent/55">
            Randevu Geçmişi
          </h2>
          <div className="overflow-hidden rounded-2xl border border-accent/[0.14] bg-surface shadow-card ring-1 ring-inset ring-white/70 px-4 pt-4 pb-2">
            {customer.history.map((h, i) => {
              const isLast = i === customer.history.length - 1;
              return (
                <div key={i} className="flex gap-3">
                  {/* Timeline spine */}
                  <div className="flex w-5 flex-col items-center pt-[3px]">
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-white ${historyDotClass(h.result)}`}
                    />
                    {!isLast && <span className="mt-1 w-px flex-1 bg-accent/[0.15]" />}
                  </div>
                  {/* Row */}
                  <div className={`flex flex-1 items-start justify-between gap-2 ${isLast ? "pb-2" : "pb-3"}`}>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-foreground leading-snug">
                        {h.service}
                      </p>
                      <p className="mt-0.5 text-[11px] text-foreground/45">{h.date}</p>
                    </div>
                    <Badge tone={historyResultTone(h.result)}>{h.result}</Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Paket durumu ─────────────────────────────────────────────── */}
        <section className="flex flex-col gap-2">
          <h2 className="px-1 text-[9px] font-bold uppercase tracking-[0.18em] text-accent/55">
            Paket Durumu
          </h2>
          {customer.packageInfo ? (
            <div className="overflow-hidden rounded-2xl border border-accent/[0.20] shadow-card ring-1 ring-inset ring-white/70">
              <div
                className="flex items-center justify-between px-4 py-3"
                style={{ background: "linear-gradient(135deg, #f8dde4 0%, #eedbc6 70%, #f5e8d8 100%)" }}
              >
                <p className="text-[12px] font-bold text-foreground/70">
                  {customer.packageInfo.name}
                </p>
                <span className="rounded-full border border-success/30 bg-success/[0.10] px-2.5 py-1 text-[11px] font-bold text-success">
                  Aktif
                </span>
              </div>
              <div className="bg-surface px-4 py-3.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-accent/50 mb-2.5">
                  Kalan Seans
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    {Array.from({ length: customer.packageInfo.sessionsLeft }).map((_, i) => (
                      <span
                        key={i}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-accent/30 bg-accent/[0.10] text-[11px] font-bold text-accent"
                      >
                        {i + 1}
                      </span>
                    ))}
                  </div>
                  <span className="text-[12px] text-foreground/50">
                    {customer.packageInfo.sessionsLeft} seans kaldı
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-foreground/[0.08] bg-surface-muted/40 px-4 py-3.5 ring-1 ring-inset ring-white/60">
              <p className="text-[12px] text-foreground/45">Aktif paket bulunmuyor.</p>
            </div>
          )}
        </section>

        {/* ── Note (only for non-risky — risky get the risk banner above) */}
        {!isRisky && (
          <div className="rounded-2xl border border-accent/[0.12] bg-surface-muted/50 px-4 py-3.5 ring-1 ring-inset ring-white/60">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-foreground/35">Not</p>
            <p className="text-[12px] leading-snug text-foreground/55">{customer.note}</p>
          </div>
        )}

        {/* ── Aksiyonlar ───────────────────────────────────────────────── */}
        <section className="flex flex-col gap-2">
          <h2 className="px-1 text-[9px] font-bold uppercase tracking-[0.18em] text-accent/55">
            Aksiyonlar
          </h2>

          {/* Primary CTA */}
          {doneActions[primaryAction.key] ? (
            <div className="flex items-center justify-center rounded-2xl border border-success/25 bg-success/[0.07] px-4 py-3.5">
              <Badge tone="success">{primaryAction.doneLabel}</Badge>
            </div>
          ) : (
            <button
              type="button"
              className="w-full rounded-2xl bg-accent px-4 py-3.5 text-[14px] font-bold text-white shadow-[0_2px_12px_rgba(176,90,114,0.28)] transition-all active:scale-[0.98] hover:bg-accent/90"
              onClick={() =>
                setSheet({
                  messageType: LABEL_TO_MSG_TYPE[primaryAction.label] ?? "reminder",
                  customerName: customer.name,
                  phone: customer.phone,
                })
              }
            >
              {primaryAction.label}
            </button>
          )}

          {/* Secondary actions */}
          <div className="grid grid-cols-2 gap-2">
            {secondaryActions.map((a) => (
              doneActions[a.key] ? (
                <div
                  key={a.key}
                  className="flex items-center justify-center rounded-xl border border-success/20 bg-surface-muted/60 px-3 py-2.5"
                >
                  <span className="text-[11px] font-semibold text-success/70">{a.doneLabel}</span>
                </div>
              ) : (
                <button
                  key={a.key}
                  type="button"
                  className="rounded-xl border border-accent/20 bg-surface px-3 py-2.5 text-[12px] font-semibold text-foreground/70 transition-all active:scale-[0.97] hover:bg-surface-muted"
                  onClick={() => setDoneActions((prev) => ({ ...prev, [a.key]: true }))}
                >
                  {a.label}
                </button>
              )
            ))}
          </div>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/90${customer.phone.replace(/\D/g, "")}`}
            className="w-full rounded-xl border border-foreground/[0.12] bg-surface px-4 py-3 text-center text-[12px] font-medium text-foreground/50 transition-colors hover:text-foreground/70 hover:bg-surface-muted"
          >
            WhatsApp ile iletişime geç
          </a>
        </section>
      </div>

      <MessageShareSheet
        open={sheet !== null}
        onClose={() => setSheet(null)}
        onSent={() => setDoneActions((prev) => ({ ...prev, [primaryAction.key]: true }))}
        messageType={sheet?.messageType ?? "reminder"}
        customerName={sheet?.customerName}
        phone={sheet?.phone}
        date={sheet?.date}
        time={sheet?.time}
      />
    </div>
  );
}
