"use client";

import { useState } from "react";
import { salon, salonSettings, whatsappTemplates } from "@/lib/mock-data";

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

export default function SalonPage() {
  const [copied, setCopied]       = useState<Record<string, boolean>>({});
  const [texts, setTexts]         = useState<Record<string, string>>(
    () => Object.fromEntries(whatsappTemplates.map((t) => [t.id, t.text])),
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftText, setDraftText] = useState("");

  return (
    <div className="flex flex-1 flex-col">

      {/* ── Header — rose-to-champagne ──────────────────────────────── */}
      <header
        className="px-5 pt-10 pb-5"
        style={{ background: "linear-gradient(160deg, #f8dde4 0%, #eedbc6 55%, #f5e8d8 100%)" }}
      >
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent/60">
          Salon kontrol merkezi
        </p>
        <h1 className="mt-2.5 text-[26px] font-bold tracking-[-0.03em] leading-[1.1] text-foreground">
          Şablonlar ve kurallar burada.
        </h1>
        <p className="mt-1 text-[12px] text-foreground/50">
          WhatsApp mesajları, kapora politikası ve paket kuralları — salonuna göre hazır tut.
        </p>
      </header>

      <div className="flex flex-col gap-4 px-4 pb-6 pt-4">

        {/* ── Salon identity card — brand card ────────────────────── */}
        <div className="overflow-hidden rounded-2xl border border-accent/[0.20] shadow-[0_4px_20px_rgba(42,21,32,0.09)] ring-1 ring-inset ring-white/70">
          {/* Brand header strip */}
          <div
            className="px-4 pt-5 pb-4"
            style={{ background: "linear-gradient(135deg, #f8dde4 0%, #eedbc6 70%, #f5e8d8 100%)" }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-foreground/40 mb-1.5">
                  Salon Profili
                </p>
                <p className="text-[22px] font-bold tracking-[-0.03em] leading-tight text-foreground">
                  {salon.name}
                </p>
                <p className="mt-1 text-[12px] text-foreground/55">
                  {salon.location}
                </p>
              </div>
              <Badge tone="success">Aktif</Badge>
            </div>
          </div>

          {/* Details */}
          <div className="bg-surface px-4 py-3.5">
            <div className="flex items-center gap-1.5 mb-2.5">
              <span className="rounded-full border border-accent/[0.16] bg-surface-muted/60 px-2.5 py-0.5 text-[11px] text-foreground/55">
                {salon.hours}
              </span>
              <span className="rounded-full border border-foreground/[0.10] bg-surface-muted/40 px-2.5 py-0.5 text-[11px] text-foreground/45">
                {salon.phone}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {salon.services.split(", ").map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-accent/[0.14] bg-accent/[0.06] px-2 py-0.5 text-[11px] text-accent/80"
                >
                  {s}
                </span>
              ))}
            </div>

            <button
              type="button"
              className="mt-3 text-[12px] font-semibold text-accent/65 hover:text-accent transition-colors"
            >
              Düzenle →
            </button>
          </div>
        </div>

        {/* ── Hızlı Ayarlar ─────────────────────────────────────────── */}
        <section className="flex flex-col gap-2">
          <h2 className="px-1 text-[9px] font-bold uppercase tracking-[0.18em] text-accent/55">
            Hızlı Ayarlar
          </h2>
          <div className="overflow-hidden rounded-2xl border border-accent/[0.14] bg-surface shadow-card ring-1 ring-inset ring-white/70">
            {salonSettings.map((s, i, arr) => (
              <button
                key={s.id}
                type="button"
                className={`flex w-full items-start justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-surface-muted active:scale-[0.99] ${
                  i < arr.length - 1 ? "border-b border-accent/[0.08]" : ""
                }`}
              >
                <p className="text-[13px] font-semibold text-foreground">{s.label}</p>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="rounded-full border border-accent/[0.16] bg-accent/[0.06] px-2.5 py-0.5 text-[10px] font-medium text-accent/70 text-right max-w-[160px] truncate">
                    {s.value}
                  </span>
                  <span className="text-[16px] leading-none text-foreground/25">›</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ── WhatsApp Şablonları ─────────────────────────────────── */}
        <section className="flex flex-col gap-2">
          <h2 className="px-1 text-[9px] font-bold uppercase tracking-[0.18em] text-accent/55">
            WhatsApp Şablonları
          </h2>
          {whatsappTemplates.map((t) => {
            const isEditing = editingId === t.id;
            return (
              <div
                key={t.id}
                className="overflow-hidden rounded-2xl border border-accent/[0.14] bg-surface shadow-card ring-1 ring-inset ring-white/70"
                style={{ borderLeft: "3px solid var(--color-accent)" }}
              >
                <div className="px-4 pt-3.5 pb-3.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[14px] font-semibold text-foreground">{t.name}</p>
                  <Badge tone="accent">{t.tag}</Badge>
                </div>

                {isEditing ? (
                  <textarea
                    className="mt-2 w-full rounded-xl border border-accent/[0.18] bg-surface-muted px-3 py-2 text-[13px] text-foreground outline-none focus:border-accent focus:ring-1 focus:ring-accent/20"
                    rows={4}
                    value={draftText}
                    onChange={(e) => setDraftText(e.target.value)}
                  />
                ) : (
                  <p className="mt-1.5 text-[12px] leading-snug text-foreground/58">{texts[t.id]}</p>
                )}

                <div className="mt-3 flex gap-2">
                  {isEditing ? (
                    <>
                      <button
                        type="button"
                        className="flex-1 rounded-xl bg-accent px-3 py-2 text-[13px] font-semibold text-white shadow-[0_2px_8px_rgba(176,90,114,0.24)] transition-all hover:bg-accent/90 active:scale-[0.97]"
                        onClick={() => {
                          setTexts((prev) => ({ ...prev, [t.id]: draftText }));
                          setEditingId(null);
                        }}
                      >
                        Kaydet
                      </button>
                      <button
                        type="button"
                        className="flex-1 rounded-xl border border-accent/20 bg-surface px-3 py-2 text-[13px] font-semibold text-foreground/72 transition-colors hover:bg-surface-muted"
                        onClick={() => setEditingId(null)}
                      >
                        Vazgeç
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="flex-1 rounded-xl bg-accent px-3 py-2 text-[13px] font-semibold text-white shadow-[0_2px_8px_rgba(176,90,114,0.24)] transition-all hover:bg-accent/90 active:scale-[0.97] disabled:opacity-55 disabled:shadow-none"
                        disabled={copied[t.id]}
                        onClick={() => setCopied((prev) => ({ ...prev, [t.id]: true }))}
                      >
                        {copied[t.id] ? "Kopyalandı" : "Kopyala"}
                      </button>
                      <button
                        type="button"
                        className="flex-1 rounded-xl border border-accent/20 bg-surface px-3 py-2 text-[13px] font-semibold text-foreground/72 transition-colors hover:bg-surface-muted"
                        onClick={() => {
                          setEditingId(t.id);
                          setDraftText(texts[t.id]);
                        }}
                      >
                        Düzenle
                      </button>
                    </>
                  )}
                </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* ── Demo card — integrated, not a warning box ──────────── */}
        <div className="overflow-hidden rounded-2xl border border-foreground/[0.08] bg-surface-muted/40 px-4 py-3.5 ring-1 ring-inset ring-white/60">
          <div className="flex items-center gap-2 mb-1">
            <span className="rounded-full border border-foreground/[0.10] bg-surface px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-foreground/40">
              MVP
            </span>
            <p className="text-[12px] font-semibold text-foreground/55">Demo modu</p>
          </div>
          <p className="text-[12px] leading-snug text-foreground/42">
            Local mock data ile çalışıyor. Gerçek WhatsApp API, ödeme ve üyelik sistemi sonraki aşamada eklenebilir.
          </p>
        </div>
      </div>
    </div>
  );
}
