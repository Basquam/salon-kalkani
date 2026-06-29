"use client";

import { useEffect, useState } from "react";
import { buildMessage, buildWhatsAppUrl, type MessageType } from "@/lib/messages";

export type SheetProps = {
  open: boolean;
  onClose: () => void;
  onSent?: () => void;
  messageType: MessageType;
  customerName?: string;
  phone?: string;
  date?: string;
  time?: string;
};

export default function MessageShareSheet({
  open,
  onClose,
  onSent,
  messageType,
  customerName,
  phone,
  date,
  time,
}: SheetProps) {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setText(buildMessage(messageType, { name: customerName, date, time }));
      setCopied(false);
    }
  }, [open, messageType, customerName, date, time]);

  const { url: waUrl, hasPhone } = buildWhatsAppUrl(phone, text);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    onSent?.();
    setTimeout(() => {
      setCopied(false);
      onClose();
    }, 1400);
  }

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[59] bg-foreground/30 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mesaj önizlemesi"
        className={`fixed inset-x-0 bottom-0 z-[60] flex flex-col overflow-hidden rounded-t-[28px] bg-surface shadow-[0_-8px_40px_rgba(42,21,32,0.18)] transition-transform duration-[340ms] [transition-timing-function:cubic-bezier(0.32,0.72,0,1)] sm:bottom-8 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-full sm:max-w-md sm:rounded-[28px] ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        {/* Gradient header */}
        <div
          className="flex flex-col items-center px-5 pt-4 pb-4"
          style={{ background: "linear-gradient(160deg, #f8dde4 0%, #eedbc6 55%, #f5e8d8 100%)" }}
        >
          {/* Drag handle */}
          <span className="mb-3 h-1 w-10 rounded-full bg-foreground/20" />
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-accent/60">
            WhatsApp Mesajı
          </p>
          <p className="mt-0.5 text-[15px] font-bold text-foreground">
            Mesajı önizle ve gönder
          </p>
        </div>

        <div className="flex flex-col gap-4 px-5 py-4">

          {/* Editable textarea */}
          <textarea
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full resize-none rounded-2xl border border-accent/[0.18] bg-background px-4 py-3 text-[13px] leading-relaxed text-foreground outline-none ring-1 ring-inset ring-white/70 focus:border-accent/40 focus:ring-accent/15 transition-colors"
          />

          {!hasPhone && (
            <p className="text-[11px] text-foreground/42">
              Telefon numarası doğrulanamadı — WhatsApp açılınca kişi seçebilirsiniz.
            </p>
          )}

          {/* Primary buttons */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={copied}
              className={`flex-1 rounded-xl px-4 py-3 text-[13px] font-bold transition-all active:scale-[0.97] ${
                copied
                  ? "border border-success/25 bg-success/[0.07] text-success"
                  : "border border-accent/20 bg-surface text-foreground/70 hover:bg-surface-muted"
              }`}
            >
              {copied ? "Kopyalandı ✓" : "Kopyala"}
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => { onSent?.(); onClose(); }}
              className="flex-1 rounded-xl bg-accent px-4 py-3 text-center text-[13px] font-bold text-white shadow-[0_2px_12px_rgba(176,90,114,0.28)] transition-all active:scale-[0.97] hover:bg-accent/90"
            >
              WhatsApp'ta aç
            </a>
          </div>

          {/* Kapat */}
          <button
            type="button"
            onClick={onClose}
            className="pb-2 text-center text-[12px] font-medium text-foreground/40 hover:text-foreground/60 transition-colors"
          >
            Kapat
          </button>
        </div>
      </div>
    </>
  );
}
