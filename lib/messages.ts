export type MessageType =
  | "appointmentConfirmation"
  | "depositRequest"
  | "reminder"
  | "packageReminder"
  | "emptySlotRecovery";

const TEMPLATES: Record<MessageType, string> = {
  appointmentConfirmation:
    "Merhaba {name}, {date}saat {time} randevunuzu onaylıyor musunuz? Uygun değilseniz bize haber verebilirsiniz.",
  depositRequest:
    "Merhaba {name}, randevunuzu güvenceye almak için küçük bir kapora rica ediyoruz. Kapora sonrası randevunuz kesinleşecektir.",
  reminder:
    "Merhaba {name}, yarınki randevunuzu hatırlatmak istedik. Sizi bekliyoruz.",
  packageReminder:
    "Merhaba {name}, paketinizde kalan seanslarınız var. Size uygun bir gün seçelim mi?",
  emptySlotRecovery:
    "Merhaba {name}, bugün uygun bir boşluğumuz oluştu. İsterseniz sizi bu saate alabiliriz.",
};

export function buildMessage(
  type: MessageType,
  vars: { name?: string; date?: string; time?: string } = {},
): string {
  let text = TEMPLATES[type];
  text = text.replace("{name}", vars.name ?? "müşterimiz");
  // date is optional — if missing, remove the placeholder + trailing space
  text = vars.date
    ? text.replace("{date}", `${vars.date} `)
    : text.replace("{date}", "");
  // time is optional
  text = vars.time
    ? text.replace("{time}", vars.time)
    : text.replace("saat {time} ", "");
  return text.replace(/\s{2,}/g, " ").trim();
}

/** Returns WhatsApp deep-link URL + whether a verified phone was used. */
export function buildWhatsAppUrl(
  phone: string | undefined,
  message: string,
): { url: string; hasPhone: boolean } {
  const encoded = encodeURIComponent(message);
  if (phone) {
    const digits = phone.replace(/\D/g, "");
    if (digits.length >= 10) {
      const intl = digits.startsWith("0") ? `90${digits.slice(1)}` : digits;
      return { url: `https://wa.me/${intl}?text=${encoded}`, hasPhone: true };
    }
  }
  // No valid phone — still open WhatsApp with pre-filled text, user picks contact
  return { url: `https://wa.me/?text=${encoded}`, hasPhone: false };
}

/** Maps Turkish CTA labels used across the app to a MessageType. */
export const LABEL_TO_MSG_TYPE: Record<string, MessageType> = {
  "Onay mesajı gönder": "appointmentConfirmation",
  "Kapora iste":        "depositRequest",
  "Hatırlatma gönder":  "reminder",
  "Paket hatırlat":     "packageReminder",
  "Hatırlatma hazırla": "reminder",
};
