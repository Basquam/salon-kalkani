"use client";

import { useState } from "react";
import Card from "@/components/Card";
import MessageShareSheet from "@/components/MessageShareSheet";
import { type MessageType } from "@/lib/messages";

import {
  todaySummary,
  todaysAppointments,
  todayEmptySlot,
  tomorrowAppointments,
  tomorrowEmptySlot,
  tomorrowSummary,
  saturdayAppointments,
  saturdaySummary,
  type AppointmentStatus,
} from "@/lib/mock-data";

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

const statusBadge: Record<AppointmentStatus, { label: string; tone: Tone }> = {
  onayBekliyor:   { label: "Onay bekliyor",  tone: "accent"  },
  onaylandı:      { label: "Onaylandı",       tone: "success" },
  kaporaOnerilir: { label: "Kapora önerilir", tone: "accent"  },
  bosluqRiski:    { label: "Boşluk riski",    tone: "danger"  },
  geldi:          { label: "Geldi",           tone: "success" },
  gelmedi:        { label: "Gelmedi",         tone: "neutral" },
};

type Day = "bugun" | "yarin" | "cumartesi";

const DAYS: { value: Day; label: string }[] = [
  { value: "bugun",     label: "Bugün"     },
  { value: "yarin",     label: "Yarın"     },
  { value: "cumartesi", label: "Cumartesi" },
];

const DAY_DATA = {
  bugun:     { appointments: todaysAppointments,   emptySlot: todayEmptySlot    as typeof todayEmptySlot | null,    summary: todaySummary    },
  yarin:     { appointments: tomorrowAppointments, emptySlot: tomorrowEmptySlot as typeof tomorrowEmptySlot | null, summary: tomorrowSummary },
  cumartesi: { appointments: saturdayAppointments, emptySlot: null              as typeof todayEmptySlot | null,    summary: saturdaySummary },
};

export default function TakvimPage() {
  const [selectedDay, setSelectedDay] = useState<Day>("bugun");
  const { appointments, emptySlot, summary } = DAY_DATA[selectedDay];

  const [statuses, setStatuses] = useState<Record<string, AppointmentStatus>>(
    () =>
      Object.fromEntries(
        [...todaysAppointments, ...tomorrowAppointments, ...saturdayAppointments].map(
          (a) => [a.id, a.status],
        ),
      ) as Record<string, AppointmentStatus>,
  );
  const [reminderSent, setReminderSent]         = useState<Record<string, boolean>>({});
  const [depositRequested, setDepositRequested] = useState<Record<string, boolean>>({});
  const [backupInvited, setBackupInvited]       = useState<Record<string, boolean>>({});
  const [sheet, setSheet] = useState<{ msgType: MessageType; name?: string; time?: string; onSent?: () => void } | null>(null);

  const setStatus = (id: string, status: AppointmentStatus) =>
    setStatuses((prev) => ({ ...prev, [id]: status }));

  return (
    <div className="flex flex-1 flex-col">

      {/* ── Header — rose-to-champagne ──────────────────────────────── */}
      <header
        className="px-5 pt-10 pb-5"
        style={{ background: "linear-gradient(160deg, #f8dde4 0%, #eedbc6 55%, #f5e8d8 100%)" }}
      >
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent/60">
          Randevu akışı
        </p>
        <h1 className="mt-2.5 text-[26px] font-bold tracking-[-0.03em] leading-[1.1] text-foreground">
          Takvimin kontrol altında.
        </h1>
        <p className="mt-1 text-[12px] text-foreground/50">
          Onay bekleyen randevuları, riskli saatleri ve boşluk fırsatlarını tek ekranda takip et.
        </p>
      </header>

      <div className="flex flex-col gap-3 px-4 pb-6 pt-4">

        {/* ── Day selector — premium segmented control ─────────────── */}
        <div className="flex rounded-2xl border border-accent/[0.16] bg-surface-muted/50 p-1 gap-1">
          {DAYS.map((d) => (
            <button
              key={d.value}
              type="button"
              onClick={() => setSelectedDay(d.value)}
              className={`flex-1 rounded-[14px] py-2.5 text-[13px] font-semibold transition-all duration-150 active:scale-[0.98] ${
                selectedDay === d.value
                  ? "bg-accent text-white shadow-[0_3px_12px_rgba(176,90,114,0.28)]"
                  : "text-foreground/50 hover:text-foreground/70 hover:bg-white/30"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        {/* ── Daily stats — horizontal stat pills ─────────────────── */}
        <div className="flex gap-2 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden">
          <div className="flex shrink-0 flex-col gap-0.5 rounded-2xl border border-foreground/[0.08] bg-surface px-4 py-3 shadow-card">
            <p className="text-[22px] font-bold leading-none tabular-nums tracking-[-0.02em] text-foreground">
              {summary.appointmentsToday}
            </p>
            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-foreground/40">
              Randevu
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-0.5 rounded-2xl border border-accent/[0.18] bg-accent/[0.04] px-4 py-3 shadow-card">
            <p className="text-[22px] font-bold leading-none tabular-nums tracking-[-0.02em] text-accent">
              {summary.waitingConfirmations}
            </p>
            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-accent/50">
              Onay bekl.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-0.5 rounded-2xl border border-danger/[0.20] bg-danger/[0.04] px-4 py-3 shadow-card">
            <p className="text-[22px] font-bold leading-none tabular-nums tracking-[-0.02em] text-danger">
              {summary.riskyCustomers}
            </p>
            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-danger/50">
              Riskli
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-0.5 rounded-2xl border border-success/[0.20] bg-success/[0.04] px-4 py-3 shadow-card">
            <p className="text-[22px] font-bold leading-none tabular-nums tracking-[-0.02em] text-success">
              {summary.depositRecommendations}
            </p>
            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-success/50">
              Kapora
            </p>
          </div>
        </div>

        {/* ── Appointment timeline ──────────────────────────────────── */}
        <div className="flex flex-col">
          {appointments.map((appt, index) => {
            const status = statuses[appt.id];
            const resolved = status === "geldi" || status === "gelmedi";
            const isLast = index === appointments.length - 1;
            const badge = statusBadge[status];

            return (
              <div key={appt.id} className="flex gap-3">
                {/* Time + dot + connector */}
                <div className="flex w-12 flex-col items-center pt-4">
                  <span className="text-[11px] font-semibold tabular-nums text-foreground/60">
                    {appt.time}
                  </span>
                  <span
                    className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-white ${
                      status === "bosluqRiski" || appt.risky
                        ? "bg-danger shadow-[0_0_0_3px_rgba(192,50,74,0.15)]"
                        : status === "kaporaOnerilir"
                          ? "bg-accent/70"
                          : status === "onaylandı" || status === "geldi"
                            ? "bg-success shadow-[0_0_0_3px_rgba(138,96,48,0.12)]"
                            : status === "gelmedi"
                              ? "bg-foreground/20"
                              : "bg-accent"
                    }`}
                  />
                  {!isLast && <span className="mt-1 w-px flex-1 bg-accent/[0.18]" />}
                </div>

                {/* Card */}
                <Card className="mb-3 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[14px] font-semibold text-foreground">{appt.customerName}</p>
                      <p className="mt-0.5 text-[12px] text-foreground/55">
                        {appt.service} · {appt.staffName}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <Badge tone={badge.tone}>{badge.label}</Badge>
                      {appt.risky && status === "onayBekliyor" && (
                        <Badge tone="danger">Riskli</Badge>
                      )}
                    </div>
                  </div>

                  {appt.priceTl && (
                    <p className="mt-2 text-[12px] text-foreground/45">
                      {appt.priceTl.toLocaleString("tr-TR")} TL
                    </p>
                  )}

                  {!resolved && (
                    <div className="mt-3 flex flex-col gap-2">
                      {status === "onayBekliyor" && (
                        <div className="flex gap-2">
                          <CtaButton
                            label="Onay mesajı gönder"
                            fullWidth
                            onClick={() =>
                              setSheet({
                                msgType: "appointmentConfirmation",
                                name: appt.customerName,
                                time: appt.time,
                                onSent: () => setStatus(appt.id, "onaylandı"),
                              })
                            }
                          />
                          {appt.risky &&
                            (reminderSent[appt.id] ? (
                              <span className="flex flex-1 items-center justify-center rounded-xl border border-accent/[0.14] px-3 py-2 text-[12px] text-foreground/45">
                                Gönderildi
                              </span>
                            ) : (
                              <CtaButton
                                label="Hatırlatma"
                                variant="secondary"
                                fullWidth
                                onClick={() =>
                                  setSheet({
                                    msgType: "reminder",
                                    name: appt.customerName,
                                    time: appt.time,
                                    onSent: () => setReminderSent((prev) => ({ ...prev, [appt.id]: true })),
                                  })
                                }
                              />
                            ))}
                        </div>
                      )}

                      {status === "kaporaOnerilir" &&
                        (depositRequested[appt.id] ? (
                          <Badge tone="success">Kapora istendi</Badge>
                        ) : (
                          <CtaButton
                            label="Kapora iste"
                            fullWidth
                            onClick={() =>
                              setSheet({
                                msgType: "depositRequest",
                                name: appt.customerName,
                                time: appt.time,
                                onSent: () => setDepositRequested((prev) => ({ ...prev, [appt.id]: true })),
                              })
                            }
                          />
                        ))}

                      {status === "bosluqRiski" &&
                        (reminderSent[appt.id] ? (
                          <Badge tone="success">Hatırlatma gönderildi</Badge>
                        ) : (
                          <CtaButton
                            label="Hatırlatma gönder"
                            fullWidth
                            onClick={() =>
                              setSheet({
                                msgType: "reminder",
                                name: appt.customerName,
                                time: appt.time,
                                onSent: () => setReminderSent((prev) => ({ ...prev, [appt.id]: true })),
                              })
                            }
                          />
                        ))}

                      <div className="flex gap-2">
                        <CtaButton
                          label="Geldi"
                          variant="secondary"
                          fullWidth
                          onClick={() => setStatus(appt.id, "geldi")}
                        />
                        <CtaButton
                          label="Gelmedi"
                          variant="danger"
                          fullWidth
                          onClick={() => setStatus(appt.id, "gelmedi")}
                        />
                      </div>
                    </div>
                  )}
                </Card>
              </div>
            );
          })}
        </div>

        {/* ── Boş Saat Kalkanı ─────────────────────────────────────── */}
        {emptySlot && (
          <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5">
                <svg viewBox="0 0 24 24" fill="none" className="h-3 w-3 text-accent/60" aria-hidden="true">
                  <path d="M12 2.5l7.5 3v5.2c0 4.7-3.1 8.4-7.5 10.3-4.4-1.9-7.5-5.6-7.5-10.3V5.5l7.5-3z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                  <path d="M8.7 12.2l2.2 2.2 4.4-4.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <h2 className="text-[9px] font-bold uppercase tracking-[0.18em] text-accent/55">
                  Boş Saat Kalkanı
                </h2>
              </div>
              <span className="text-[10px] text-accent/40">Kalkan devreye alındı</span>
            </div>
            <div className="overflow-hidden rounded-2xl border border-accent/[0.18] bg-surface shadow-card ring-1 ring-inset ring-white/70">

              {/* Slot risk header */}
              <div className="flex items-start justify-between gap-2 border-b border-accent/[0.10] bg-danger/[0.025] px-4 pb-3 pt-4">
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-semibold text-foreground">
                    {emptySlot.time} · Boş saat
                  </p>
                  <p className="mt-0.5 text-[12px] text-foreground/55">{emptySlot.note}</p>
                </div>
                <span className="mt-0.5 shrink-0 rounded-full border border-danger/30 bg-danger/[0.07] px-2.5 py-1 text-[11px] font-bold text-danger">
                  {emptySlot.estimatedLostRevenueTl.toLocaleString("tr-TR")} TL
                </span>
              </div>

              {/* Backup candidates */}
              <div className="px-4 pb-4 pt-3">
                <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.18em] text-accent/50">
                  Yedek müşteri önerileri
                </p>
                {emptySlot.backupCandidates.map((c, i, arr) => (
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
                            setSheet({
                              msgType: "emptySlotRecovery",
                              name: c.name,
                              time: emptySlot?.time,
                              onSent: () => setBackupInvited((prev) => ({ ...prev, [c.id]: true })),
                            })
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
        )}
      </div>

      <MessageShareSheet
        open={sheet !== null}
        onClose={() => setSheet(null)}
        onSent={() => { sheet?.onSent?.(); setSheet(null); }}
        messageType={sheet?.msgType ?? "reminder"}
        customerName={sheet?.name}
        time={sheet?.time}
      />
    </div>
  );
}
