"use client";

import { useState } from "react";
import {
  backupSlotOpportunity,
  depositRecommendation,
  riskyAppointments,
  todaySummary,
  waitingConfirmations,
} from "@/lib/mock-data";
import MessageShareSheet, { type SheetProps } from "@/components/MessageShareSheet";
import { type MessageType } from "@/lib/messages";

/* ── Design tokens ─────────────────────────────────────────────────────────
   accent  = mauve #b05a72
   success = champagne #8a6030
   danger  = rose-red #c0324a
   All used via CSS vars — keep in sync with globals.css
────────────────────────────────────────────────────────────────────────── */

type Tone = "danger" | "accent" | "success" | "neutral";

function Badge({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  const styles: Record<Tone, string> = {
    danger:  "border border-danger/30  bg-danger/[0.07]  text-danger",
    accent:  "border border-accent/25  bg-accent/[0.07]  text-accent",
    success: "border border-success/25 bg-success/[0.07] text-success",
    neutral: "border border-foreground/12 bg-foreground/[0.04] text-foreground/45",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles[tone]}`}
    >
      {children}
    </span>
  );
}

function CtaButton({
  label,
  variant = "primary",
  onClick,
  fullWidth = false,
}: {
  label: string;
  variant?: "primary" | "secondary" | "danger";
  onClick: () => void;
  fullWidth?: boolean;
}) {
  const base = "whitespace-nowrap rounded-xl px-3 py-2 text-[13px] font-semibold transition-all active:scale-[0.97]";
  const styles: Record<string, string> = {
    primary:   `${base} bg-accent text-white shadow-[0_2px_8px_rgba(176,90,114,0.24)] hover:bg-accent/90`,
    secondary: `${base} border border-accent/20 bg-surface text-foreground/72 hover:bg-surface-muted`,
    danger:    `${base} border border-danger/30 bg-danger/[0.06] text-danger hover:bg-danger/10`,
  };
  return (
    <button
      type="button"
      className={`${styles[variant]} ${fullWidth ? "flex-1" : ""}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

function ShieldIcon({ className = "h-3 w-3 text-accent" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.5l7.5 3v5.2c0 4.7-3.1 8.4-7.5 10.3-4.4-1.9-7.5-5.6-7.5-10.3V5.5l7.5-3z"
        fill="currentColor" fillOpacity="0.18"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M8.7 12.2l2.2 2.2 4.4-4.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type RiskyState = "riskli" | "onaylandı" | "geldi" | "gelmedi";

export default function KalkanPage() {
  const [riskyState, setRiskyState] = useState<Record<string, RiskyState>>(
    () => Object.fromEntries(riskyAppointments.map((a) => [a.id, "riskli"])) as Record<string, RiskyState>,
  );
  const [confirmedSent, setConfirmedSent] = useState<Record<string, boolean>>({});
  const [depositRequested, setDepositRequested] = useState(false);
  const [backupInvited, setBackupInvited] = useState<Record<string, boolean>>({});
  const [sheet, setSheet] = useState<{ msgType: MessageType; name?: string; phone?: string; time?: string; onSent?: () => void } | null>(null);

  return (
    <div className="flex flex-1 flex-col">

      {/* ── Header — rose-to-champagne, matches /bugun ──────────────── */}
      <header
        className="px-5 pt-10 pb-5"
        style={{ background: "linear-gradient(160deg, #f8dde4 0%, #eedbc6 55%, #f5e8d8 100%)" }}
      >
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent/60">
          Bugünün gelir koruması
        </p>
        <h1 className="mt-2.5 text-[26px] font-bold tracking-[-0.03em] leading-[1.1] text-foreground">
          Kalkan devrede.
        </h1>
        <p className="mt-1 text-[12px] text-foreground/50">
          Riskli randevuları, kapora önerilerini ve boş saat fırsatlarını tek ekranda yönet.
        </p>
      </header>

      <div className="flex flex-col gap-4 px-4 pb-6 pt-4">

        {/* ── Hero: Bugünün Kalkan Durumu ─────────────────────────────── */}
        <div className="overflow-hidden rounded-2xl border border-accent/[0.22] shadow-[0_4px_20px_rgba(42,21,32,0.10),0_1px_4px_rgba(42,21,32,0.06)] ring-1 ring-inset ring-white/70">

          {/* Card header — gradient strip */}
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{ background: "linear-gradient(135deg, #f8dde4 0%, #eedbc6 70%, #f5e8d8 100%)" }}
          >
            <div className="flex items-center gap-2">
              <ShieldIcon className="h-4 w-4 text-accent" />
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-foreground/65">
                Kalkan Durumu
              </p>
            </div>
            <span className="rounded-full border border-foreground/10 bg-white/50 px-2 py-0.5 text-[10px] tabular-nums font-medium text-foreground/50">
              {todaySummary.appointmentsToday} randevu
            </span>
          </div>

          {/* Revenue pair */}
          <div className="grid grid-cols-2 gap-px bg-accent/[0.08]">
            <div className="flex flex-col justify-between bg-danger/[0.05] p-4">
              <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-danger/65">
                Kayıp riski
              </p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-[34px] font-bold leading-none tabular-nums tracking-[-0.04em] text-danger">
                  {todaySummary.estimatedLostRevenueTl.toLocaleString("tr-TR")}
                </span>
                <span className="text-[13px] font-semibold text-danger/50">TL</span>
              </div>
              <p className="mt-1 text-[9px] text-danger/40">önlenebilir kayıp</p>
            </div>
            <div className="flex flex-col justify-between bg-success/[0.06] p-4">
              <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-success/65">
                Korunan gelir
              </p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-[34px] font-bold leading-none tabular-nums tracking-[-0.04em] text-success">
                  {todaySummary.protectedRevenueTl.toLocaleString("tr-TR")}
                </span>
                <span className="text-[13px] font-semibold text-success/50">TL</span>
              </div>
              <p className="mt-1 text-[9px] text-success/40">bu hafta kurtarıldı</p>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-px bg-accent/[0.08]">
            <div className="flex flex-col gap-0.5 bg-surface px-3 py-3.5">
              <p className="text-[24px] font-bold leading-none tabular-nums tracking-[-0.02em] text-danger">
                {todaySummary.riskyCustomers}
              </p>
              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-danger/50">
                Riskli
              </p>
            </div>
            <div className="flex flex-col gap-0.5 bg-surface px-3 py-3.5">
              <p className="text-[24px] font-bold leading-none tabular-nums tracking-[-0.02em] text-accent">
                {todaySummary.waitingConfirmations}
              </p>
              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-accent/50">
                Onay bekliyor
              </p>
            </div>
            <div className="flex flex-col gap-0.5 bg-surface px-3 py-3.5">
              <p className="text-[24px] font-bold leading-none tabular-nums tracking-[-0.02em] text-success">
                {todaySummary.savedTimeThisWeekHours}<span className="text-[14px]"> sa</span>
              </p>
              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-success/50">
                Bu hafta
              </p>
            </div>
          </div>
        </div>

        {/* ── Riskli randevular ────────────────────────────────────────── */}
        <section className="flex flex-col gap-2">
          <h2 className="px-1 text-[9px] font-bold uppercase tracking-[0.18em] text-accent/55">
            Riskli Randevular
          </h2>
          {riskyAppointments.map((appt) => {
            const status = riskyState[appt.id];
            const resolved = status === "geldi" || status === "gelmedi";
            return (
              <div
                key={appt.id}
                className={`relative overflow-hidden rounded-2xl border ring-1 ring-inset ring-white/70 transition-all duration-200 ${
                  status === "riskli"
                    ? "border-danger/30 bg-[#fff8f9] shadow-[0_2px_12px_rgba(192,50,74,0.10)] hover:shadow-[0_4px_18px_rgba(192,50,74,0.17)] hover:border-danger/40"
                    : "border-accent/[0.14] bg-surface shadow-card"
                }`}
              >
                {/* Left priority bar */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1 ${
                    status === "riskli"
                      ? "bg-danger"
                      : status === "onaylandı"
                        ? "bg-accent/50"
                        : "bg-foreground/12"
                  }`}
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-2.5 py-4 pl-5 pr-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] font-semibold leading-snug text-foreground">
                        {appt.customerName}
                      </p>
                      <p className="mt-0.5 text-[12px] text-foreground/55">
                        {appt.time} · {appt.service}
                      </p>
                    </div>
                    {status === "riskli"   && <Badge tone="danger">Riskli</Badge>}
                    {status === "onaylandı" && <Badge tone="accent">Onaylandı</Badge>}
                    {status === "geldi"     && <Badge tone="success">Geldi</Badge>}
                    {status === "gelmedi"   && <Badge tone="neutral">Gelmedi</Badge>}
                  </div>
                  <p className="text-[12px] leading-snug text-foreground/50">{appt.reason}</p>
                  {!resolved && (
                    <div className="flex flex-col gap-2">
                      {status === "riskli" && (
                        <CtaButton
                          label="Onay mesajı gönder"
                          fullWidth
                          onClick={() =>
                            setSheet({
                              msgType: "appointmentConfirmation",
                              name: appt.customerName,
                              time: appt.time,
                              onSent: () => setRiskyState((prev) => ({ ...prev, [appt.id]: "onaylandı" })),
                            })
                          }
                        />
                      )}
                      <div className="flex gap-2">
                        <CtaButton
                          label="Geldi işaretle"
                          variant="secondary"
                          fullWidth
                          onClick={() =>
                            setRiskyState((prev) => ({ ...prev, [appt.id]: "geldi" }))
                          }
                        />
                        <CtaButton
                          label="Gelmedi işaretle"
                          variant="danger"
                          fullWidth
                          onClick={() =>
                            setRiskyState((prev) => ({ ...prev, [appt.id]: "gelmedi" }))
                          }
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </section>

        {/* ── Onay bekleyen randevular ─────────────────────────────────── */}
        <section className="flex flex-col gap-2">
          <h2 className="px-1 text-[9px] font-bold uppercase tracking-[0.18em] text-accent/55">
            Onay Bekleyen Randevular
          </h2>
          <div className="overflow-hidden rounded-2xl border border-accent/[0.14] bg-surface shadow-card ring-1 ring-inset ring-white/70">
            {waitingConfirmations.map((appt, i) => (
              <div
                key={appt.id}
                className={`flex flex-col gap-2.5 px-4 py-4 ${
                  i < waitingConfirmations.length - 1
                    ? "border-b border-accent/[0.08]"
                    : ""
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-semibold leading-snug text-foreground">
                      {appt.customerName}
                    </p>
                    <p className="mt-0.5 text-[12px] text-foreground/55">
                      {appt.time} · {appt.service}
                    </p>
                  </div>
                  {/* Revenue-at-risk stamp */}
                  <span className="mt-0.5 shrink-0 rounded-full border border-danger/28 bg-danger/[0.06] px-2 py-0.5 text-[9px] font-bold text-danger">
                    {appt.revenueTl.toLocaleString("tr-TR")} TL riskte
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="accent">Onay bekliyor</Badge>
                  {confirmedSent[appt.id] ? (
                    <Badge tone="success">Mesaj gönderildi</Badge>
                  ) : (
                    <CtaButton
                      label="Onay mesajı gönder"
                      onClick={() =>
                        setSheet({
                          msgType: "appointmentConfirmation",
                          name: appt.customerName,
                          time: appt.time,
                          onSent: () => setConfirmedSent((prev) => ({ ...prev, [appt.id]: true })),
                        })
                      }
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Kapora önerisi ───────────────────────────────────────────── */}
        <section className="flex flex-col gap-2">
          <h2 className="px-1 text-[9px] font-bold uppercase tracking-[0.18em] text-accent/55">
            Kapora Önerisi
          </h2>
          <div className="overflow-hidden rounded-2xl border border-accent/[0.14] bg-surface px-4 py-4 shadow-card ring-1 ring-inset ring-white/70">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold text-foreground">
                  {depositRecommendation.customerName}
                </p>
                <p className="mt-0.5 text-[12px] text-foreground/55">
                  {depositRecommendation.time} · {depositRecommendation.service}
                </p>
              </div>
              <span className="mt-0.5 shrink-0 rounded-full border border-accent/25 bg-accent/[0.07] px-2.5 py-1 text-[11px] font-semibold text-accent">
                {depositRecommendation.amountTl.toLocaleString("tr-TR")} TL
              </span>
            </div>
            <p className="mt-2 text-[12px] leading-snug text-foreground/50">
              {depositRecommendation.reason}
            </p>
            <div className="mt-3 flex">
              {depositRequested ? (
                <Badge tone="success">Kapora talebi gönderildi</Badge>
              ) : (
                <CtaButton
                  label="Kapora iste"
                  fullWidth
                  onClick={() =>
                    setSheet({
                      msgType: "depositRequest",
                      name: depositRecommendation.customerName,
                      time: depositRecommendation.time,
                      onSent: () => setDepositRequested(true),
                    })
                  }
                />
              )}
            </div>
          </div>
        </section>

        {/* ── Boş Saat Kalkanı ─────────────────────────────────────────── */}
        <section className="flex flex-col gap-2">
          <div className="flex items-center gap-1.5 px-1">
            <ShieldIcon className="h-3 w-3 text-accent/60" />
            <h2 className="text-[9px] font-bold uppercase tracking-[0.18em] text-accent/55">
              Boş Saat Kalkanı
            </h2>
          </div>
          <div className="overflow-hidden rounded-2xl border border-accent/[0.18] bg-surface shadow-card ring-1 ring-inset ring-white/70">

            {/* Slot risk header */}
            <div className="flex items-start justify-between gap-2 border-b border-accent/[0.10] bg-danger/[0.025] px-4 pb-3 pt-4">
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold text-foreground">
                  {backupSlotOpportunity.time} · Boş saat riski
                </p>
                <p className="mt-0.5 text-[12px] text-foreground/52">
                  {backupSlotOpportunity.riskReason}
                </p>
              </div>
              <span className="mt-0.5 shrink-0 rounded-full border border-danger/30 bg-danger/[0.07] px-2.5 py-1 text-[11px] font-bold text-danger">
                {backupSlotOpportunity.estimatedLostRevenueTl.toLocaleString("tr-TR")} TL
              </span>
            </div>

            {/* Candidate list */}
            <div className="px-4 pb-4 pt-3">
              <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.18em] text-accent/50">
                Yedek müşteri önerileri
              </p>
              {backupSlotOpportunity.backupCandidates.map((c, i, arr) => (
                <div
                  key={c.id}
                  className={`flex items-start justify-between gap-3 py-3 ${
                    i < arr.length - 1 ? "border-b border-accent/[0.08]" : ""
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-foreground">{c.name}</p>
                    <p className="text-[11px] text-foreground/55">{c.service}</p>
                    <p className="mt-0.5 text-[11px] text-foreground/42">{c.reason}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <span className="flex flex-col items-end gap-0.5">
                      <span className="text-[8px] font-semibold uppercase tracking-[0.1em] text-foreground/38">
                        Güven skoru
                      </span>
                      <span
                        className={`text-[15px] font-bold tabular-nums leading-none ${
                          c.trustScore >= 80
                            ? "text-success"
                            : c.trustScore >= 60
                              ? "text-accent"
                              : "text-danger"
                        }`}
                      >
                        {c.trustScore}
                      </span>
                    </span>
                    {backupInvited[c.id] ? (
                      <Badge tone="success">Çağrıldı</Badge>
                    ) : (
                      <button
                        type="button"
                        className="rounded-xl bg-accent px-3 py-1.5 text-[12px] font-semibold text-white shadow-[0_2px_8px_rgba(176,90,114,0.22)] transition-all hover:bg-accent/90 active:scale-[0.97]"
                        onClick={() =>
                          setBackupInvited((prev) => ({ ...prev, [c.id]: true }))
                        }
                      >
                        Çağır
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <MessageShareSheet
        open={sheet !== null}
        onClose={() => setSheet(null)}
        onSent={() => { sheet?.onSent?.(); setSheet(null); }}
        messageType={sheet?.msgType ?? "appointmentConfirmation"}
        customerName={sheet?.name}
        phone={sheet?.phone}
        time={sheet?.time}
      />
    </div>
  );
}
