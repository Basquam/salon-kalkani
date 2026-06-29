"use client";

import { useState } from "react";
import Link from "next/link";
import Card from "@/components/Card";
import MessageShareSheet from "@/components/MessageShareSheet";
import { LABEL_TO_MSG_TYPE, type MessageType } from "@/lib/messages";

import { customers, type TrustStatus } from "@/lib/mock-data";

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

const statusBadge: Record<TrustStatus, { label: string; tone: Tone }> = {
  guvenilir:      { label: "Güvenilir",      tone: "success" },
  dikkat:         { label: "Dikkat",          tone: "accent"  },
  riskli:         { label: "Riskli",          tone: "danger"  },
  kaporaOnerilir: { label: "Kapora önerilir", tone: "accent"  },
};

const CHIPS: { label: string; value: TrustStatus | "tumu" }[] = [
  { label: "Tümü",      value: "tumu"           },
  { label: "Güvenilir", value: "guvenilir"       },
  { label: "Dikkat",    value: "dikkat"          },
  { label: "Riskli",    value: "riskli"          },
  { label: "Kapora",    value: "kaporaOnerilir"  },
];

const doneLabel: Record<string, string> = {
  "Kapora iste":        "Kapora istendi",
  "Onay mesajı gönder": "Onay gönderildi",
  "Hatırlatma gönder":  "Hatırlatma gönderildi",
};

export default function MusterilerPage() {
  const [actionDone, setActionDone] = useState<Record<string, boolean>>({});
  const [query, setQuery]           = useState("");
  const [activeChip, setActiveChip] = useState<TrustStatus | "tumu">("tumu");
  const [sheet, setSheet] = useState<{ msgType: MessageType; name?: string; phone?: string; onSent?: () => void } | null>(null);

  const riskyCount   = customers.filter((c) => c.trustStatus === "riskli" || c.trustStatus === "dikkat").length;
  const trustedCount = customers.filter((c) => c.trustStatus === "guvenilir").length;
  const depositCount = customers.filter((c) => c.trustStatus === "kaporaOnerilir").length;

  const q = query.trim().toLowerCase();
  const filteredCustomers = customers.filter((c) => {
    const chipOk = activeChip === "tumu" || c.trustStatus === activeChip;
    if (!chipOk) return false;
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      c.lastService.toLowerCase().includes(q) ||
      statusBadge[c.trustStatus].label.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex flex-1 flex-col">

      {/* ── Header — rose-to-champagne ──────────────────────────────── */}
      <header
        className="px-5 pt-10 pb-5"
        style={{ background: "linear-gradient(160deg, #f8dde4 0%, #eedbc6 55%, #f5e8d8 100%)" }}
      >
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent/60">
          Müşteri zekâsı
        </p>
        <h1 className="mt-2.5 text-[26px] font-bold tracking-[-0.03em] leading-[1.1] text-foreground">
          Kimi arayacağını biliyorsun.
        </h1>
        <p className="mt-1 text-[12px] text-foreground/50">
          Güven skoru, no-show riski, paket durumu ve kapora önerilerini tek ekranda gör.
        </p>
      </header>

      <div className="flex flex-col gap-3 px-4 pb-6 pt-4">

        {/* ── Stats — intelligence summary ────────────────────────────── */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="overflow-hidden rounded-2xl border border-foreground/[0.08] bg-surface p-4 shadow-card ring-1 ring-inset ring-white/70">
            <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-foreground/35">Toplam Müşteri</p>
            <p className="mt-2 text-[32px] font-bold leading-none tabular-nums tracking-[-0.04em] text-foreground">
              {customers.length}
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-success/[0.22] bg-success/[0.04] p-4 shadow-card ring-1 ring-inset ring-white/70">
            <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-success/65">Güvenilir</p>
            <p className="mt-2 text-[32px] font-bold leading-none tabular-nums tracking-[-0.04em] text-success">
              {trustedCount}
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-danger/[0.22] bg-danger/[0.04] p-4 shadow-card ring-1 ring-inset ring-white/70">
            <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-danger/65">Dikkat / Riskli</p>
            <p className="mt-2 text-[32px] font-bold leading-none tabular-nums tracking-[-0.04em] text-danger">
              {riskyCount}
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-accent/[0.20] bg-accent/[0.04] p-4 shadow-card ring-1 ring-inset ring-white/70">
            <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-accent/65">Kapora Önerilen</p>
            <p className="mt-2 text-[32px] font-bold leading-none tabular-nums tracking-[-0.04em] text-accent">
              {depositCount}
            </p>
          </div>
        </div>

        {/* ── Risk insight ─────────────────────────────────────────── */}
        <div className="overflow-hidden rounded-2xl border border-danger/[0.20] bg-danger/[0.03] shadow-card ring-1 ring-inset ring-white/70" style={{ borderLeft: "4px solid var(--color-danger)" }}>
          <div className="px-4 py-3.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-danger/60 mb-1">Gelir Uyarısı</p>
            <p className="text-[13px] font-semibold leading-snug text-danger">
              Riskli müşteriler için kapora istemek bugün 1.200 TL kayıp gelir riskini azaltabilir.
            </p>
          </div>
        </div>

        {/* ── Search ───────────────────────────────────────────────── */}
        <input
          type="search"
          placeholder="İsim, telefon veya hizmet ara…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-xl border border-accent/[0.18] bg-surface px-4 py-2.5 text-[13px] text-foreground placeholder:text-foreground/38 outline-none focus:border-accent focus:ring-1 focus:ring-accent/20"
        />

        {/* ── Filter chips ─────────────────────────────────────────── */}
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden">
          {CHIPS.map((chip) => (
            <button
              key={chip.value}
              type="button"
              onClick={() => setActiveChip(chip.value)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-all active:scale-[0.97] ${
                activeChip === chip.value
                  ? "bg-accent text-white shadow-[0_1px_6px_rgba(176,90,114,0.22)]"
                  : "border border-accent/[0.18] bg-surface text-foreground/60 hover:bg-surface-muted"
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* ── Customer list ─────────────────────────────────────────── */}
        {filteredCustomers.length === 0 && (
          <p className="py-8 text-center text-[13px] text-foreground/40">
            Bu filtreye uygun müşteri bulunamadı.
          </p>
        )}

        {filteredCustomers.map((c) => {
          const badge = statusBadge[c.trustStatus];
          const done  = actionDone[c.id];

          return (
            <Card key={c.id}>
              <div className="flex items-start justify-between gap-2">
                <Link href={`/musteriler/${c.id}`} className="group">
                  <p className="text-[14px] font-semibold text-foreground group-hover:text-accent">
                    {c.name}
                  </p>
                </Link>
                <Badge tone={badge.tone}>{badge.label}</Badge>
              </div>

              <div className="mt-1.5 flex items-center gap-3">
                {/* Trust score — intelligence metric */}
                <div className="flex items-baseline gap-1.5">
                  <span
                    className={`text-[22px] font-bold leading-none tabular-nums tracking-[-0.02em] ${
                      c.trustScore >= 80
                        ? "text-success"
                        : c.trustScore >= 60
                          ? "text-accent"
                          : "text-danger"
                    }`}
                  >
                    {c.trustScore}
                  </span>
                  <span className="text-[10px] font-medium text-foreground/38">güven skoru</span>
                </div>
                <span className="text-[11px] text-foreground/40">{c.phone}</span>
              </div>

              <p className="mt-2 text-[12px] leading-snug text-foreground/58">{c.note}</p>

              <div className="mt-3 flex gap-2">
                {done ? (
                  <Badge tone="success">
                    {doneLabel[c.actionLabel] ?? "Tamamlandı"}
                  </Badge>
                ) : (
                  <button
                    type="button"
                    className="flex-1 rounded-xl bg-accent px-3 py-2 text-[13px] font-semibold text-white shadow-[0_2px_8px_rgba(176,90,114,0.24)] transition-all hover:bg-accent/90 active:scale-[0.97]"
                    onClick={() =>
                      setSheet({
                        msgType: LABEL_TO_MSG_TYPE[c.actionLabel] ?? "reminder",
                        name: c.name,
                        phone: c.phone,
                        onSent: () => setActionDone((prev) => ({ ...prev, [c.id]: true })),
                      })
                    }
                  >
                    {c.actionLabel}
                  </button>
                )}
                <button
                  type="button"
                  className="rounded-full border border-foreground/[0.12] px-3 py-1.5 text-[11px] font-medium text-foreground/45 transition-colors hover:text-foreground/65"
                  onClick={() =>
                    setSheet({
                      msgType: "reminder",
                      name: c.name,
                      phone: c.phone,
                    })
                  }
                >
                  WhatsApp
                </button>
              </div>
            </Card>
          );
        })}
      </div>

      <MessageShareSheet
        open={sheet !== null}
        onClose={() => setSheet(null)}
        onSent={() => { sheet?.onSent?.(); setSheet(null); }}
        messageType={sheet?.msgType ?? "reminder"}
        customerName={sheet?.name}
        phone={sheet?.phone}
      />
    </div>
  );
}
