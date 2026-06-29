import type { ReactNode } from "react";
import { redirect } from "next/navigation";

/* ─── Design Lab ────────────────────────────────────────────────────────────
   4 radically different visual concepts for the "Bugün" screen.
   Static prototypes only — no state, no routing, no functional components.
   Uses position:fixed overlay (z-60) to escape the max-w-md shell.
────────────────────────────────────────────────────────────────────────────── */

export default function DesignLabPage() {
  if (process.env.NODE_ENV === "production") redirect("/bugun");
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 60,
        overflowY: "auto",
        background: "#0c0c0b",
        fontFamily: "inherit",
        color: "#fff",
      }}
    >
      {/* ── Lab top bar ──────────────────────────────────────────────── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1,
          background: "#0c0c0b",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          padding: "15px 20px",
        }}
      >
        <div
          style={{
            maxWidth: 1380,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "-0.02em" }}>
            Salon Kalkanı
          </span>
          <span style={{ width: 1, height: 13, background: "rgba(255,255,255,0.14)", flexShrink: 0 }} />
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.38)", fontWeight: 500 }}>
            Design Lab
          </span>
          <span style={{ flex: 1 }} />
          <span
            style={{
              fontSize: 9,
              fontWeight: 700,
              color: "rgba(255,255,255,0.18)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            4 kavram · Bugün ekranı
          </span>
        </div>
      </div>

      {/* ── Concept grid ─────────────────────────────────────────────── */}
      <div
        style={{
          maxWidth: 1380,
          margin: "0 auto",
          padding: "28px 20px 72px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(285px, 1fr))",
          gap: 26,
        }}
      >
        <Frame
          n="01"
          title="Beauty Business OS"
          desc="Fresha ops confidence. Sage bg, deep green accent, revenue-first KPI, pill nav."
        >
          <C1 />
        </Frame>

        <Frame
          n="02"
          title="Premium Skincare Editorial"
          desc="Awwwards beauty editorial. Italic heading, cream ground, divider-only layout, text tabs."
        >
          <C2 />
        </Frame>

        <Frame
          n="03"
          title="Clinic Tech Calm"
          desc="Clinical data product. Cool blue-gray, progress bars, monospace numbers, segmented nav."
        >
          <C3 />
        </Frame>

        <Frame
          n="04"
          title="Boutique Ledger"
          desc="Ink stamp aesthetic. Warm paper, ledger TL entries, dashed stamp cards, ruled tabs."
        >
          <C4 />
        </Frame>
      </div>
    </div>
  );
}

function Frame({
  n,
  title,
  desc,
  children,
}: {
  n: string;
  title: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div style={{ marginBottom: 8, display: "flex", gap: 8, alignItems: "baseline" }}>
        <span
          style={{
            fontSize: 9,
            fontWeight: 700,
            color: "rgba(255,255,255,0.18)",
            letterSpacing: "0.12em",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {n}
        </span>
        <span
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: "rgba(255,255,255,0.88)",
            letterSpacing: "-0.01em",
          }}
        >
          {title}
        </span>
      </div>
      <p
        style={{
          fontSize: 10,
          color: "rgba(255,255,255,0.26)",
          margin: "0 0 12px",
          lineHeight: 1.55,
        }}
      >
        {desc}
      </p>
      <div
        style={{
          borderRadius: 24,
          overflow: "hidden",
          boxShadow:
            "0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   CONCEPT 1 — BEAUTY BUSINESS OS
   Warm sage bg · deep green · app-native cards · revenue-first · pill nav
═══════════════════════════════════════════════════════════════════════════ */
function C1() {
  const bg   = "#ecf3ef";
  const surf = "#ffffff";
  const grn  = "#2a7c5f";
  const dgrn = "#1a3d2e";
  const red  = "#b5453d";
  const ok   = "#2d7a52";
  const line = "rgba(0,0,0,0.07)";

  const stats: Array<[string, string, string]> = [
    ["5",   "Onay",  ok],
    ["2",   "Risk",  red],
    ["3",   "Bekl.", grn],
    ["4sa", "Süre",  "#3d5e56"],
  ];

  return (
    <div
      style={{ background: bg, display: "flex", flexDirection: "column", minHeight: 595 }}
    >
      {/* Status bar */}
      <div style={{ padding: "13px 16px 0", display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 10, fontWeight: 600, color: dgrn }}>9:41</span>
        <span style={{ fontSize: 10, fontWeight: 600, color: dgrn }}>●●●</span>
      </div>

      {/* Header */}
      <div style={{ padding: "12px 16px 8px" }}>
        <p style={{ fontSize: 8, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(26,61,46,0.38)", margin: "0 0 6px" }}>
          28 Haziran Pazar
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 8 }}>
          <h1 style={{ fontSize: 21, fontWeight: 800, letterSpacing: "-0.03em", color: dgrn, margin: 0, lineHeight: 1.1 }}>
            Işıl Beauty<br />Studio
          </h1>
          <div
            style={{
              width: 34, height: 34, borderRadius: "50%",
              background: "rgba(42,124,95,0.12)",
              border: "1.5px solid rgba(42,124,95,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: 2, flexShrink: 0,
            }}
          >
            <svg viewBox="0 0 16 16" fill="none" width={14} height={14}>
              <path d="M8 1.5L13 3.5V8c0 2.8-2.1 5.1-5 6.5C5.1 13.1 3 10.8 3 8V3.5L8 1.5z" fill="rgba(42,124,95,0.18)" stroke={grn} strokeWidth={1.4} strokeLinejoin="round" />
              <path d="M5.5 8l2 2 3-3" stroke={grn} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <p style={{ fontSize: 11.5, color: "rgba(26,61,46,0.42)", margin: "4px 0 0" }}>8 randevu bugün · 2 risk mevcut</p>
      </div>

      {/* KPI card */}
      <div style={{ margin: "2px 14px 10px", background: surf, borderRadius: 14, overflow: "hidden", boxShadow: "0 1px 2px rgba(0,0,0,0.05),0 4px 16px rgba(0,0,0,0.07)" }}>
        {/* header */}
        <div style={{ padding: "7px 14px", borderBottom: `1px solid ${line}`, display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: grn, display: "block" }} />
          <span style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: "0.13em", textTransform: "uppercase", color: grn }}>Bugünün Kalkanı</span>
          <span style={{ marginLeft: "auto", fontSize: 9, color: "rgba(0,0,0,0.28)", fontVariantNumeric: "tabular-nums" }}>8 randevu</span>
        </div>

        {/* Revenue */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: line }}>
          <div style={{ padding: "11px 13px", background: "rgba(181,69,61,0.04)" }}>
            <p style={{ fontSize: 7.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(181,69,61,0.65)", margin: "0 0 4px" }}>Kayıp riski</p>
            <div style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
              <span style={{ fontSize: 22, fontWeight: 800, color: red, letterSpacing: "-0.04em", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>1.200</span>
              <span style={{ fontSize: 10, fontWeight: 600, color: "rgba(181,69,61,0.6)" }}>TL</span>
            </div>
          </div>
          <div style={{ padding: "11px 13px", background: "rgba(45,122,82,0.04)" }}>
            <p style={{ fontSize: 7.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(45,122,82,0.65)", margin: "0 0 4px" }}>Korunan</p>
            <div style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
              <span style={{ fontSize: 22, fontWeight: 800, color: ok, letterSpacing: "-0.04em", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>2.800</span>
              <span style={{ fontSize: 10, fontWeight: 600, color: "rgba(45,122,82,0.6)" }}>TL</span>
            </div>
          </div>
        </div>

        {/* Stats 4-col */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: line }}>
          {stats.map(([v, l, c]) => (
            <div key={l} style={{ padding: "8px 4px", background: "#f1f7f4", textAlign: "center" }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: c, lineHeight: 1, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>{v}</div>
              <div style={{ fontSize: 7, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "rgba(0,0,0,0.38)", marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Alert */}
      <div style={{ margin: "0 14px 10px", padding: "8px 12px", background: "rgba(181,69,61,0.06)", borderRadius: 10, border: "1px solid rgba(181,69,61,0.14)", display: "flex", gap: 7, alignItems: "center" }}>
        <span style={{ fontSize: 13, fontWeight: 900, color: red, flexShrink: 0, lineHeight: 1 }}>!</span>
        <p style={{ fontSize: 11, color: "rgba(181,69,61,0.88)", fontWeight: 500, margin: 0, lineHeight: 1.3 }}>
          Müdahale edilmezse <strong>1.200 TL</strong> riske girebilir.
        </p>
      </div>

      {/* Action card */}
      <div style={{ margin: "0 14px", position: "relative", background: surf, borderRadius: 13, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.05),0 4px 12px rgba(0,0,0,0.07)", border: "1px solid rgba(181,69,61,0.16)" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: red }} />
        <div style={{ padding: "10px 12px 10px 16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "flex-start" }}>
            <div>
              <p style={{ fontSize: 12.5, fontWeight: 700, color: dgrn, margin: "0 0 2px" }}>14:30 randevusu riskli</p>
              <p style={{ fontSize: 10.5, color: "rgba(26,61,46,0.45)", margin: 0 }}>Elif Yıldız · 2/3 randevu kaçırdı</p>
            </div>
            <span style={{ background: "rgba(181,69,61,0.1)", color: red, fontSize: 8, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "3px 7px", borderRadius: 100, flexShrink: 0 }}>Acil</span>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 9 }}>
            <div style={{ background: grn, color: "#fff", fontSize: 11, fontWeight: 700, padding: "6px 13px", borderRadius: 9 }}>Kalkan'a git</div>
          </div>
        </div>
      </div>

      <div style={{ flex: 1 }} />

      {/* Bottom nav */}
      <div style={{ background: surf, borderTop: `1px solid ${line}`, padding: "8px 4px 12px", display: "flex", justifyContent: "space-around" }}>
        {(["Bugün","Takvim","Müşt.","Kalkan","Salon"] as const).map((l, i) => (
          <div key={l} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "5px 8px", borderRadius: 9, background: i === 0 ? "rgba(42,124,95,0.09)" : "transparent" }}>
            <div style={{ width: 15, height: 15, borderRadius: 3, background: i === 0 ? grn : "rgba(0,0,0,0.13)" }} />
            <span style={{ fontSize: 8, fontWeight: i === 0 ? 700 : 500, color: i === 0 ? grn : "rgba(0,0,0,0.3)" }}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   CONCEPT 2 — PREMIUM SKINCARE EDITORIAL
   Cream bg · italic bold heading · no cards, only dividers · giant KPI number
   · botanical line accent · text-only uppercase nav
═══════════════════════════════════════════════════════════════════════════ */
function C2() {
  const bg    = "#faf7f2";
  const ink   = "#1f1a13";
  const gold  = "#8a6c3e";
  const muted = "rgba(31,26,19,0.42)";
  const red   = "#8a3228";
  const ok    = "#35664a";
  const div   = "rgba(31,26,19,0.1)";

  return (
    <div style={{ background: bg, display: "flex", flexDirection: "column", minHeight: 595, color: ink }}>

      {/* Status */}
      <div style={{ padding: "14px 18px 0", display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 10, fontWeight: 500, color: muted, letterSpacing: "0.08em" }}>9:41</span>
        <span style={{ fontSize: 10, color: muted }}>···</span>
      </div>

      {/* Header — italic editorial */}
      <div style={{ padding: "16px 20px 12px" }}>
        <p style={{ fontSize: 8, fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", color: `rgba(138,108,62,0.55)`, margin: "0 0 10px" }}>
          28 Haziran · Pazar
        </p>
        <h1
          style={{
            fontSize: 26,
            fontWeight: 800,
            fontStyle: "italic",
            letterSpacing: "-0.04em",
            color: ink,
            margin: 0,
            lineHeight: 1.1,
          }}
        >
          Işıl Beauty<br />Studio
        </h1>
        <p style={{ fontSize: 11.5, color: muted, margin: "7px 0 0", fontWeight: 400, letterSpacing: "0.01em" }}>
          8 randevu bugün · 2 risk var
        </p>
      </div>

      {/* Thin divider */}
      <div style={{ margin: "0 20px", height: 1, background: div }} />

      {/* Editorial KPI — giant number, no card */}
      <div style={{ padding: "18px 20px 14px", textAlign: "center" }}>
        <p style={{ fontSize: 7.5, fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", color: `rgba(138,44,40,0.5)`, margin: "0 0 8px" }}>
          Kayıp riski
        </p>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", gap: 4 }}>
          <span
            style={{
              fontSize: 52,
              fontWeight: 900,
              fontStyle: "italic",
              letterSpacing: "-0.05em",
              color: red,
              lineHeight: 1,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            1.200
          </span>
          <span style={{ fontSize: 16, fontWeight: 700, color: `rgba(138,44,40,0.55)`, fontStyle: "italic" }}>TL</span>
        </div>

        {/* Botanical line accent */}
        <div style={{ margin: "10px auto", width: 48, height: 1, background: `linear-gradient(to right, transparent, ${gold}, transparent)` }} />

        <p style={{ fontSize: 11, color: ok, fontWeight: 600, margin: 0, letterSpacing: "0.01em" }}>
          Korunan · <strong>2.800 TL</strong>
        </p>
      </div>

      {/* Thin divider */}
      <div style={{ margin: "0 20px", height: 1, background: div }} />

      {/* Stats — horizontal minimal row */}
      <div style={{ padding: "12px 20px", display: "flex", gap: 0 }}>
        {([["5","Onaylandı",ok],["2","Riskli",red],["3","Bekliyor",gold],["4sa","Kazanılan",`rgba(31,26,19,0.45)`]] as [string,string,string][]).map(([v,l,c],i,arr) => (
          <div key={l} style={{ flex: 1, textAlign: "center", borderRight: i < arr.length-1 ? `1px solid ${div}` : "none" }}>
            <div style={{ fontSize: 18, fontWeight: 800, fontStyle: "italic", color: c, lineHeight: 1, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>{v}</div>
            <div style={{ fontSize: 7.5, fontWeight: 500, color: muted, marginTop: 3, lineHeight: 1.2 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Thin divider */}
      <div style={{ margin: "0 20px", height: 1, background: div }} />

      {/* Koruma — editorial plain list */}
      <div style={{ padding: "10px 20px" }}>
        <p style={{ fontSize: 8, fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: `rgba(138,108,62,0.45)`, margin: "0 0 8px" }}>
          Koruma Akışı
        </p>
        {(["Riski gör","Boş saati koru","Müşteriyi değerlendir","Mesajı hazırla"] as const).map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 0", borderBottom: `1px solid ${div}` }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: `rgba(138,108,62,0.4)`, fontVariantNumeric: "tabular-nums", letterSpacing: "0.06em", minWidth: 18 }}>0{i+1}</span>
            <span style={{ fontSize: 11.5, fontWeight: 500, color: ink, flex: 1 }}>{s}</span>
            <span style={{ fontSize: 10, color: gold }}>→</span>
          </div>
        ))}
      </div>

      {/* Action — plain border-left, no card */}
      <div style={{ margin: "8px 20px", borderLeft: `2.5px solid ${red}`, paddingLeft: 12 }}>
        <p style={{ fontSize: 12.5, fontWeight: 700, fontStyle: "italic", color: ink, margin: "0 0 2px" }}>14:30 randevusu riskli</p>
        <p style={{ fontSize: 10.5, color: muted, margin: 0 }}>Elif Yıldız · onay bekleniyor</p>
      </div>

      <div style={{ flex: 1 }} />

      {/* Nav — text only, uppercase */}
      <div style={{ borderTop: `1px solid ${div}`, padding: "10px 12px 13px" }}>
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {(["BUGÜN","TAKVİM","MÜŞ.","KALKAN","SALON"] as const).map((l, i) => (
            <div key={l} style={{ textAlign: "center" }}>
              <span
                style={{
                  fontSize: 8,
                  fontWeight: i === 0 ? 700 : 500,
                  letterSpacing: "0.1em",
                  color: i === 0 ? gold : muted,
                  borderBottom: i === 0 ? `1.5px solid ${gold}` : "none",
                  paddingBottom: i === 0 ? 2 : 0,
                }}
              >
                {l}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   CONCEPT 3 — CLINIC TECH CALM
   Cool blue-gray bg · clinical status blocks · progress bars · monospace
   numbers · segmented control nav
═══════════════════════════════════════════════════════════════════════════ */
function C3() {
  const bg    = "#edf2f7";
  const surf  = "#ffffff";
  const blue  = "#0e6e7b";
  const teal  = "#38b2ac";
  const red   = "#e53e3e";
  const ok    = "#38a169";
  const text  = "#1e293b";
  const muted = "rgba(30,41,59,0.45)";
  const line  = "rgba(30,41,59,0.09)";
  const mono  = "ui-monospace, 'SF Mono', Menlo, monospace";

  return (
    <div style={{ background: bg, display: "flex", flexDirection: "column", minHeight: 595 }}>

      {/* Status / header — compact clinical */}
      <div style={{ padding: "14px 16px 10px", background: surf, borderBottom: `1px solid ${line}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: ok, display: "block", boxShadow: `0 0 0 2px rgba(56,161,105,0.2)` }} />
          <span style={{ fontSize: 9, fontWeight: 700, color: muted, letterSpacing: "0.1em", textTransform: "uppercase" }}>Sistem aktif</span>
          <span style={{ marginLeft: "auto", fontFamily: mono, fontSize: 9, color: muted }}>9:41</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ fontSize: 14, fontWeight: 700, color: text, margin: 0, letterSpacing: "-0.01em" }}>Işıl Beauty Studio</p>
            <p style={{ fontSize: 10, color: muted, margin: "2px 0 0", fontFamily: mono }}>28.06.2026 · Pazar</p>
          </div>
          <div style={{ background: `rgba(14,110,123,0.1)`, border: `1px solid rgba(14,110,123,0.2)`, borderRadius: 8, padding: "4px 10px" }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: blue, letterSpacing: "0.06em", textTransform: "uppercase" }}>Kalkan Aktif</span>
          </div>
        </div>
      </div>

      {/* Clinical KPI — status blocks with progress */}
      <div style={{ padding: "12px 14px 10px" }}>
        <p style={{ fontSize: 8, fontWeight: 700, color: muted, letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 10px" }}>Gelir Durumu</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>

          {/* Risk block */}
          <div style={{ background: surf, borderRadius: 12, padding: "11px 13px", border: `1px solid rgba(229,62,62,0.2)`, boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 6 }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: red, display: "block" }} />
              <span style={{ fontSize: 7.5, fontWeight: 700, color: `rgba(229,62,62,0.7)`, letterSpacing: "0.12em", textTransform: "uppercase" }}>Risk</span>
            </div>
            <div style={{ fontFamily: mono, fontSize: 19, fontWeight: 700, color: red, letterSpacing: "-0.02em", lineHeight: 1 }}>1.200</div>
            <div style={{ fontSize: 9, color: `rgba(229,62,62,0.6)`, marginTop: 1, fontFamily: mono }}>TL</div>
            <div style={{ marginTop: 7, height: 3, background: "rgba(229,62,62,0.12)", borderRadius: 100 }}>
              <div style={{ height: "100%", width: "30%", background: red, borderRadius: 100 }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
              <span style={{ fontSize: 7, color: muted, fontFamily: mono }}>0</span>
              <span style={{ fontSize: 7, color: muted, fontFamily: mono }}>4.000 TL</span>
            </div>
          </div>

          {/* Protected block */}
          <div style={{ background: surf, borderRadius: 12, padding: "11px 13px", border: `1px solid rgba(56,161,105,0.2)`, boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 6 }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: ok, display: "block" }} />
              <span style={{ fontSize: 7.5, fontWeight: 700, color: `rgba(56,161,105,0.7)`, letterSpacing: "0.12em", textTransform: "uppercase" }}>Korunan</span>
            </div>
            <div style={{ fontFamily: mono, fontSize: 19, fontWeight: 700, color: ok, letterSpacing: "-0.02em", lineHeight: 1 }}>2.800</div>
            <div style={{ fontSize: 9, color: `rgba(56,161,105,0.6)`, marginTop: 1, fontFamily: mono }}>TL</div>
            <div style={{ marginTop: 7, height: 3, background: "rgba(56,161,105,0.12)", borderRadius: 100 }}>
              <div style={{ height: "100%", width: "70%", background: ok, borderRadius: 100 }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
              <span style={{ fontSize: 7, color: muted, fontFamily: mono }}>0</span>
              <span style={{ fontSize: 7, color: muted, fontFamily: mono }}>4.000 TL</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats — monospace clinical grid */}
      <div style={{ margin: "0 14px 10px", background: surf, borderRadius: 12, border: `1px solid ${line}`, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0 }}>
          {([["05","Onay",ok],["02","Risk",red],["03","Bekl.",teal],["4sa","Süre",blue]] as [string,string,string][]).map(([v,l,c],i,arr) => (
            <div key={l} style={{ padding: "10px 0", textAlign: "center", borderRight: i < arr.length-1 ? `1px solid ${line}` : "none" }}>
              <div style={{ fontFamily: mono, fontSize: 18, fontWeight: 700, color: c, letterSpacing: "-0.02em", lineHeight: 1 }}>{v}</div>
              <div style={{ fontSize: 7.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", color: muted, marginTop: 3 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Clinical alert */}
      <div style={{ margin: "0 14px 10px", background: "rgba(229,62,62,0.05)", border: `1px solid rgba(229,62,62,0.18)`, borderRadius: 12, padding: "10px 13px", display: "flex", gap: 10, alignItems: "center" }}>
        <div style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(229,62,62,0.1)", border: `1.5px solid rgba(229,62,62,0.35)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <span style={{ fontFamily: mono, fontSize: 11, fontWeight: 700, color: red, lineHeight: 1 }}>!</span>
        </div>
        <div>
          <p style={{ fontSize: 10.5, fontWeight: 700, color: text, margin: "0 0 1px" }}>14:30 Risk Alarmı</p>
          <p style={{ fontSize: 10, color: muted, margin: 0, fontFamily: mono }}>Elif Yıldız · 2/3 no-show</p>
        </div>
        <div style={{ marginLeft: "auto", background: blue, color: "#fff", fontSize: 10, fontWeight: 700, padding: "5px 11px", borderRadius: 8, flexShrink: 0 }}>
          İncele
        </div>
      </div>

      {/* Koruma steps — minimal list */}
      <div style={{ margin: "0 14px" }}>
        {(["Riski gör","Boş saati koru","Müşteriyi değerlendir","Mesajı hazırla"] as const).map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 9, padding: "6px 0", borderBottom: `1px solid ${line}` }}>
            <span style={{ fontFamily: mono, fontSize: 9, color: muted, minWidth: 16 }}>0{i+1}</span>
            <span style={{ fontSize: 11, color: text, flex: 1 }}>{s}</span>
            <span style={{ fontSize: 9, color: teal }}>→</span>
          </div>
        ))}
      </div>

      <div style={{ flex: 1 }} />

      {/* Segmented nav */}
      <div style={{ padding: "10px 12px 14px", background: surf, borderTop: `1px solid ${line}` }}>
        <div style={{ background: bg, borderRadius: 10, padding: "3px", display: "flex", gap: 2 }}>
          {(["Bugün","Takvim","Müşt.","Kalkan","Salon"] as const).map((l, i) => (
            <div
              key={l}
              style={{
                flex: 1,
                textAlign: "center",
                padding: "5px 0",
                borderRadius: 8,
                background: i === 0 ? surf : "transparent",
                boxShadow: i === 0 ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
              }}
            >
              <span style={{ fontSize: 8.5, fontWeight: i === 0 ? 700 : 500, color: i === 0 ? blue : muted }}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   CONCEPT 4 — BOUTIQUE LEDGER / INK STAMP
   Warm paper bg · CSS ruled lines · ledger TL entries · dashed stamp cards
   · ink aesthetic · text-only tab nav with border-top
═══════════════════════════════════════════════════════════════════════════ */
function C4() {
  const paper = "#f5ede0";
  const surf  = "#fffdf8";
  const ink   = "#2d1f0e";
  const red   = "#952020";
  const ok    = "#2c5c3a";
  const stamp = "#8b1c1c";
  const line  = "rgba(45,31,14,0.1)";
  const ruled = "rgba(45,31,14,0.07)";

  return (
    <div
      style={{
        background: paper,
        backgroundImage: `repeating-linear-gradient(transparent, transparent 27px, ${ruled} 27px, ${ruled} 28px)`,
        display: "flex",
        flexDirection: "column",
        minHeight: 595,
        color: ink,
      }}
    >
      {/* Header — stamp aesthetic */}
      <div style={{ padding: "16px 18px 10px", background: surf, backgroundImage: `repeating-linear-gradient(transparent, transparent 27px, ${ruled} 27px, ${ruled} 28px)`, borderBottom: `2px solid ${ink}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <p style={{ fontSize: 7.5, fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: `rgba(45,31,14,0.4)`, margin: "0 0 5px" }}>
              Güzellik Merkezi
            </p>
            <h1
              style={{
                fontSize: 19,
                fontWeight: 900,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: ink,
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              IŞIL BEAUTY<br />STUDIO
            </h1>
          </div>
          {/* Stamp circle */}
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: "50%",
              border: `2px solid ${ink}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: 7, fontWeight: 900, letterSpacing: "0.12em", textTransform: "uppercase", color: ink, lineHeight: 1 }}>28 HAZ</span>
            <span style={{ fontSize: 8.5, fontWeight: 900, color: ink, letterSpacing: "0.04em", lineHeight: 1, marginTop: 1 }}>PAZ</span>
          </div>
        </div>
        <p style={{ fontSize: 11, color: `rgba(45,31,14,0.45)`, margin: "6px 0 0" }}>8 randevu · 2 risk</p>
      </div>

      {/* KPI — ledger entries */}
      <div style={{ padding: "10px 18px", background: surf, backgroundImage: `repeating-linear-gradient(transparent, transparent 27px, ${ruled} 27px, ${ruled} 28px)` }}>
        <p style={{ fontSize: 7.5, fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: `rgba(45,31,14,0.38)`, margin: "0 0 8px" }}>
          Gelir Defteri
        </p>

        {/* Ledger rows */}
        <div style={{ borderTop: `1px solid ${line}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "8px 0", borderBottom: `1px solid ${line}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 20, height: 20, borderRadius: 4, border: `1.5px solid ${stamp}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 9, fontWeight: 900, color: stamp, lineHeight: 1 }}>!</span>
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color: stamp }}>Kayıp riski</span>
            </div>
            <span style={{ fontSize: 16, fontWeight: 900, color: stamp, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>1.200,00 TL</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "8px 0", borderBottom: `1px solid ${line}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 20, height: 20, borderRadius: 4, border: `1.5px solid ${ok}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 9, fontWeight: 900, color: ok, lineHeight: 1 }}>✓</span>
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color: ok }}>Korunan gelir</span>
            </div>
            <span style={{ fontSize: 16, fontWeight: 900, color: ok, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>2.800,00 TL</span>
          </div>
        </div>

        {/* Stat ledger row */}
        <div style={{ display: "flex", gap: 0, marginTop: 8, borderTop: `1px solid ${line}`, paddingTop: 8 }}>
          {([["5","Onay",ok],["2","Risk",red],["3","Bekl","#6e4e1e"],["4sa","Süre",`rgba(45,31,14,0.4)`]] as [string,string,string][]).map(([v,l,c],i,arr) => (
            <div key={l} style={{ flex: 1, textAlign: "center", borderRight: i < arr.length-1 ? `1px dashed ${line}` : "none" }}>
              <div style={{ fontSize: 17, fontWeight: 900, color: c, letterSpacing: "-0.02em", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{v}</div>
              <div style={{ fontSize: 7.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.14em", color: `rgba(45,31,14,0.38)`, marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Action card — dashed stamp border */}
      <div style={{ margin: "10px 16px", border: `1.5px dashed rgba(149,32,32,0.5)`, borderRadius: 10, padding: "11px 14px", background: `rgba(255,253,248,0.8)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "flex-start" }}>
          <div>
            <p style={{ fontSize: 12.5, fontWeight: 700, color: stamp, margin: "0 0 2px" }}>14:30 randevusu riskli</p>
            <p style={{ fontSize: 11, color: `rgba(45,31,14,0.45)`, margin: 0 }}>Elif Yıldız · onay bekleniyor</p>
          </div>
          {/* Ink stamp label */}
          <div style={{ border: `2px solid ${stamp}`, borderRadius: 4, padding: "2px 7px", transform: "rotate(-2deg)", flexShrink: 0 }}>
            <span style={{ fontSize: 8, fontWeight: 900, letterSpacing: "0.1em", textTransform: "uppercase", color: stamp }}>ACİL</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 9 }}>
          <div style={{ border: `1.5px solid ${ink}`, borderRadius: 7, padding: "5px 13px" }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: ink }}>Kalkan'a git →</span>
          </div>
        </div>
      </div>

      {/* Koruma steps — minimal dotted list */}
      <div style={{ padding: "0 18px" }}>
        <p style={{ fontSize: 7.5, fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: `rgba(45,31,14,0.38)`, margin: "0 0 6px" }}>
          Koruma Akışı
        </p>
        {(["Riski gör","Boş saati koru","Müşteriyi değerlendir","Mesajı hazırla"] as const).map((s, i) => (
          <div key={s} style={{ display: "flex", gap: 9, alignItems: "center", padding: "5px 0", borderBottom: `1px dotted ${line}` }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: `rgba(45,31,14,0.3)`, minWidth: 18, fontVariantNumeric: "tabular-nums" }}>0{i+1}</span>
            <span style={{ fontSize: 11, color: ink }}>{s}</span>
          </div>
        ))}
      </div>

      <div style={{ flex: 1 }} />

      {/* Nav — text only with border-top on active */}
      <div style={{ borderTop: `2px solid ${ink}`, padding: "8px 8px 12px", background: surf }}>
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {(["Bugün","Takvim","Müşt.","Kalkan","Salon"] as const).map((l, i) => (
            <div
              key={l}
              style={{
                textAlign: "center",
                paddingTop: 5,
                borderTop: i === 0 ? `2px solid ${ink}` : "2px solid transparent",
              }}
            >
              <span
                style={{
                  fontSize: 8.5,
                  fontWeight: i === 0 ? 900 : 500,
                  letterSpacing: i === 0 ? "0.06em" : "0.02em",
                  textTransform: i === 0 ? "uppercase" : "none",
                  color: i === 0 ? ink : `rgba(45,31,14,0.38)`,
                }}
              >
                {l}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
