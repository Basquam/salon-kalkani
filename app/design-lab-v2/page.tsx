import { redirect } from "next/navigation";

/* ── Design Lab v2 ─────────────────────────────────────────────────────────
   4 radical visual concepts for the "Bugün" screen.
   Static prototypes — pure inline styles + a <style> tag for keyframes.
   Escapes layout shell via position:fixed z-60.
──────────────────────────────────────────────────────────────────────────── */

const css = `
  .dlv2 * { box-sizing: border-box; margin: 0; padding: 0; }
  .dlv2 ::-webkit-scrollbar { display: none; }

  .dlv2-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 32px;
    max-width: 1380px;
    margin: 0 auto;
    padding: 32px 24px 80px;
    align-items: start;
  }
  @media (max-width: 1100px) {
    .dlv2-grid { grid-template-columns: repeat(2, 1fr); gap: 28px; }
  }
  @media (max-width: 640px) {
    .dlv2-grid { grid-template-columns: 1fr; gap: 40px; padding: 24px 16px 80px; }
  }

  @keyframes risk-pulse {
    0%,100% { opacity: 1; }
    50%      { opacity: 0.55; }
  }
  @keyframes glow-purple {
    0%,100% { box-shadow: 0 0 16px 2px rgba(142,110,220,0.22); }
    50%      { box-shadow: 0 0 28px 6px rgba(142,110,220,0.42); }
  }
  @keyframes glow-emerald {
    0%,100% { box-shadow: 0 0 14px 2px rgba(45,106,79,0.18), inset 0 1px 0 rgba(82,183,136,0.12); }
    50%      { box-shadow: 0 0 28px 6px rgba(45,106,79,0.34), inset 0 1px 0 rgba(82,183,136,0.22); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }

  /* Riso grain texture overlay */
  .riso-screen::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 50;
    pointer-events: none;
    border-radius: inherit;
    opacity: 0.055;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size: 180px 180px;
  }

  /* Glass card shared */
  .glass-card {
    background: rgba(255,255,255,0.42);
    border: 1px solid rgba(255,255,255,0.72);
    backdrop-filter: blur(18px) saturate(1.6);
    -webkit-backdrop-filter: blur(18px) saturate(1.6);
    box-shadow: 0 4px 24px rgba(100,80,180,0.08), inset 0 1px 0 rgba(255,255,255,0.6);
  }

  /* Dark glass card */
  .dark-glass {
    background: rgba(255,255,255,0.038);
    border: 1px solid rgba(255,255,255,0.08);
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.07), 0 2px 12px rgba(0,0,0,0.3);
  }

  /* Bottom nav active dot */
  .c1-nav-active::after {
    content: '';
    display: block;
    width: 3px; height: 3px;
    background: #b05a72;
    border-radius: 50%;
    margin: 3px auto 0;
  }
  .c2-nav-active::after {
    content: '';
    display: block;
    width: 3px; height: 3px;
    background: #7c5cbf;
    border-radius: 50%;
    margin: 3px auto 0;
  }
  .c4-nav-active::after {
    content: '';
    display: block;
    width: 3px; height: 3px;
    background: #52b788;
    border-radius: 50%;
    margin: 3px auto 0;
  }
`;

/* ── SVG icons (20×20) ──────────────────────────────────────────────────── */
function IconClock({ color = "currentColor" }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7.5" stroke={color} strokeWidth="1.5" />
      <path d="M10 6v4l2.5 2" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function IconCal({ color = "currentColor" }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <rect x="2.5" y="4.5" width="15" height="13" rx="2" stroke={color} strokeWidth="1.5" />
      <path d="M7 2.5v4M13 2.5v4M2.5 9h15" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function IconPeople({ color = "currentColor" }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <circle cx="7" cy="7" r="3" stroke={color} strokeWidth="1.5" />
      <path d="M1 18c0-3.3 2.7-6 6-6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="13" cy="7" r="3" stroke={color} strokeWidth="1.5" />
      <path d="M13 12c3.3 0 6 2.7 6 6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function IconShield({ color = "currentColor" }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M10 2L3 6v5c0 4.2 3 7.2 7 8 4-0.8 7-3.8 7-8V6L10 2z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
function IconStore({ color = "currentColor" }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M2 8h16M4 8l2-5h8l2 5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M4 8v10h12V8" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="8" y="13" width="4" height="5" rx="1" fill={color} />
    </svg>
  );
}

/* ── Phone chrome wrapper ────────────────────────────────────────────────── */
function Phone({
  chromeColor,
  screenBg,
  children,
  className = "",
}: {
  chromeColor: string;
  screenBg: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 280,
        margin: "0 auto",
        borderRadius: 44,
        border: `7px solid ${chromeColor}`,
        background: chromeColor,
        boxShadow: `0 0 0 1px rgba(0,0,0,0.12), 0 20px 60px rgba(0,0,0,0.28), 0 4px 16px rgba(0,0,0,0.18)`,
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Dynamic island */}
      <div
        style={{
          position: "absolute",
          top: 10,
          left: "50%",
          transform: "translateX(-50%)",
          width: 80,
          height: 22,
          background: "#000",
          borderRadius: 99,
          zIndex: 10,
        }}
      />
      {/* Screen */}
      <div
        className={className}
        style={{
          background: screenBg,
          borderRadius: 37,
          height: 560,
          overflow: "hidden",
          position: "relative",
        }}
      >
        {children}
      </div>
      {/* Home bar */}
      <div
        style={{
          height: 6,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 2,
        }}
      >
        <div style={{ width: 80, height: 3, background: "rgba(255,255,255,0.25)", borderRadius: 99 }} />
      </div>
    </div>
  );
}

/* ── Concept card wrapper ────────────────────────────────────────────────── */
function ConceptCard({
  number,
  title,
  sub,
  children,
}: {
  number: string;
  title: string;
  sub: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <span
            style={{
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.28)",
            }}
          >
            {number}
          </span>
          <span style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.07)" }} />
        </div>
        <p style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.88)", lineHeight: 1.3, marginBottom: 4 }}>
          {title}
        </p>
        <p style={{ fontSize: 11, color: "rgba(255,255,255,0.38)", lineHeight: 1.5 }}>{sub}</p>
      </div>
      {children}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   CONCEPT 1 — Pink / Mauve Beauty Luxe
══════════════════════════════════════════════════════════════════════════ */
function C1() {
  const m = "#b05a72"; // mauve
  const ch = "#8a6030"; // champagne dark
  const bg = "#fdf7f8";
  const surf = "#fff9fa";
  const dk = "#2a1520";
  const muted = "#9a7080";

  return (
    <Phone chromeColor="#c4a0ae" screenBg={bg}>
      {/* Status bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "36px 18px 4px", fontSize: 11, fontWeight: 600, color: dk }}>
        <span>09:41</span>
        <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
          <span style={{ fontSize: 10 }}>●●●</span>
          <span style={{ fontSize: 10 }}>▮▮▮▮</span>
        </div>
      </div>

      {/* Header */}
      <div
        style={{
          background: "linear-gradient(160deg, #f8dde4 0%, #eedbc6 60%, #f5e8d8 100%)",
          padding: "14px 18px 16px",
          borderBottom: `1px solid rgba(176,90,114,0.1)`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <p style={{ fontSize: 17, fontWeight: 700, color: dk, fontFamily: "Georgia, serif", letterSpacing: "-0.02em", lineHeight: 1.2 }}>
              Işıl Beauty
            </p>
            <p style={{ fontSize: 10, color: muted, marginTop: 2, letterSpacing: "0.04em" }}>28 Haziran, Pazar</p>
          </div>
          <div
            style={{
              background: m,
              color: "#fff",
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: "0.08em",
              padding: "4px 10px",
              borderRadius: 99,
              marginTop: 2,
            }}
          >
            KALKAN AKTİF
          </div>
        </div>
      </div>

      {/* KPI row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: "12px 14px 0" }}>
        {/* Protected */}
        <div
          style={{
            background: "#fff9f0",
            border: "1px solid #e8c8a0",
            borderRadius: 18,
            padding: "12px 10px",
            boxShadow: "0 2px 8px rgba(184,120,48,0.08)",
          }}
        >
          <p style={{ fontSize: 7, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#b08040", marginBottom: 4 }}>Korunan Gelir</p>
          <p style={{ fontSize: 22, fontWeight: 800, color: ch, lineHeight: 1, letterSpacing: "-0.03em" }}>2.800</p>
          <p style={{ fontSize: 9, color: "#c09048", marginTop: 1 }}>Türk Lirası</p>
        </div>
        {/* Risk */}
        <div
          style={{
            background: "#fff5f7",
            border: "1px solid #e8b0bc",
            borderRadius: 18,
            padding: "12px 10px",
            boxShadow: "0 2px 8px rgba(176,90,114,0.08)",
          }}
        >
          <p style={{ fontSize: 7, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: m, marginBottom: 4 }}>Kayıp Riski</p>
          <p
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: m,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              animation: "risk-pulse 2.5s ease-in-out infinite",
            }}
          >
            1.200
          </p>
          <p style={{ fontSize: 9, color: "#c07088", marginTop: 1 }}>Türk Lirası</p>
        </div>
      </div>

      {/* Stats chips */}
      <div style={{ display: "flex", gap: 6, padding: "10px 14px 0", flexWrap: "wrap" }}>
        {[
          { label: "5 onaylandı", bg: "#e8f0dc", color: "#4a6830" },
          { label: "2 riskli", bg: "#fde8ec", color: "#b04060" },
          { label: "3 bekliyor", bg: "#f0e8f8", color: "#7040a0" },
        ].map((c) => (
          <span
            key={c.label}
            style={{ fontSize: 9, fontWeight: 700, background: c.bg, color: c.color, padding: "4px 9px", borderRadius: 99, letterSpacing: "0.02em" }}
          >
            {c.label}
          </span>
        ))}
        <span style={{ fontSize: 9, color: muted, display: "flex", alignItems: "center", gap: 3, marginLeft: 2 }}>
          <IconClock color={muted} />
          <span style={{ fontSize: 9, color: muted }}>4 sa kazanıldı</span>
        </span>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: "rgba(176,90,114,0.08)", margin: "10px 14px 0" }} />

      {/* Flow section */}
      <div style={{ padding: "8px 14px 0" }}>
        <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: muted, marginBottom: 8 }}>Koruma Akışı</p>
        {[
          "Riski gör",
          "Boş saati koru",
          "Müşteriyi değerlendir",
          "Mesajı hazırla",
        ].map((step, i) => (
          <div
            key={step}
            style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                background: i === 0 ? m : "rgba(176,90,114,0.12)",
                color: i === 0 ? "#fff" : m,
                fontSize: 9,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {i + 1}
            </div>
            <p style={{ fontSize: 11, color: i === 0 ? dk : muted, fontWeight: i === 0 ? 600 : 400 }}>{step}</p>
          </div>
        ))}
      </div>

      {/* Alert card */}
      <div
        style={{
          margin: "8px 14px 0",
          background: "#fff5f7",
          border: `1.5px solid ${m}`,
          borderRadius: 14,
          padding: "10px 12px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: m,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <span style={{ color: "#fff", fontSize: 13 }}>!</span>
        </div>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: m }}>14:30 randevusu riskli</p>
          <p style={{ fontSize: 9, color: muted, marginTop: 1 }}>Hemen işlem yap</p>
        </div>
        <div
          style={{
            background: m,
            color: "#fff",
            fontSize: 9,
            fontWeight: 700,
            padding: "5px 10px",
            borderRadius: 99,
            whiteSpace: "nowrap",
          }}
        >
          Koru
        </div>
      </div>

      {/* Bottom nav */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background: "rgba(253,247,248,0.95)",
          borderTop: "1px solid rgba(176,90,114,0.12)",
          display: "flex",
          justifyContent: "space-around",
          padding: "8px 4px 12px",
        }}
      >
        {[
          { label: "Bugün", icon: <IconClock color={m} />, active: true },
          { label: "Takvim", icon: <IconCal color={muted} /> },
          { label: "Müşteriler", icon: <IconPeople color={muted} /> },
          { label: "Kalkan", icon: <IconShield color={muted} /> },
          { label: "Salon", icon: <IconStore color={muted} /> },
        ].map((t) => (
          <div key={t.label} className={t.active ? "c1-nav-active" : ""} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
            {t.icon}
            <span style={{ fontSize: 8, fontWeight: t.active ? 700 : 500, color: t.active ? m : muted }}>{t.label}</span>
          </div>
        ))}
      </div>
    </Phone>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   CONCEPT 2 — Purple Liquid Glass Salon OS
══════════════════════════════════════════════════════════════════════════ */
function C2() {
  const purple = "#7c5cbf";
  const lavender = "#a48cd4";
  const dk = "#1f1535";
  const muted = "rgba(31,21,53,0.5)";

  return (
    <Phone
      chromeColor="#dcd6f0"
      screenBg="linear-gradient(145deg,#ede7f8 0%,#f5f0fc 40%,#e6eef8 100%)"
    >
      {/* Floating blobs behind everything */}
      <div
        style={{
          position: "absolute",
          top: -40,
          right: -40,
          width: 180,
          height: 180,
          background: "radial-gradient(circle,rgba(142,110,220,0.28) 0%,transparent 70%)",
          borderRadius: "50%",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: -30,
          width: 140,
          height: 140,
          background: "radial-gradient(circle,rgba(100,168,220,0.22) 0%,transparent 70%)",
          borderRadius: "50%",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "40%",
          right: -20,
          width: 100,
          height: 100,
          background: "radial-gradient(circle,rgba(220,140,180,0.18) 0%,transparent 70%)",
          borderRadius: "50%",
          zIndex: 0,
        }}
      />

      {/* All content on top of blobs */}
      <div style={{ position: "relative", zIndex: 1, height: "100%", display: "flex", flexDirection: "column" }}>
        {/* Status */}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "36px 18px 4px", fontSize: 11, fontWeight: 600, color: dk }}>
          <span>09:41</span>
          <span style={{ fontSize: 10 }}>●●● ▮▮▮</span>
        </div>

        {/* Glass header */}
        <div
          className="glass-card"
          style={{
            margin: "6px 12px 0",
            borderRadius: 20,
            padding: "12px 14px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <p style={{ fontSize: 15, fontWeight: 700, color: dk, letterSpacing: "-0.02em" }}>Işıl Beauty Studio</p>
              <p style={{ fontSize: 10, color: muted, marginTop: 2 }}>28 Haziran, Pazar</p>
            </div>
            <div
              style={{
                background: purple,
                color: "#fff",
                fontSize: 8,
                fontWeight: 700,
                letterSpacing: "0.08em",
                padding: "4px 9px",
                borderRadius: 99,
                boxShadow: `0 2px 10px rgba(124,92,191,0.4)`,
              }}
            >
              AKTIF
            </div>
          </div>
        </div>

        {/* KPI glass cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: "8px 12px 0" }}>
          <div
            className="glass-card"
            style={{
              borderRadius: 18,
              padding: "12px 10px",
              animation: "glow-purple 3s ease-in-out infinite",
            }}
          >
            <p style={{ fontSize: 7, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: lavender, marginBottom: 4 }}>Korunan</p>
            <p style={{ fontSize: 21, fontWeight: 800, color: dk, letterSpacing: "-0.03em", lineHeight: 1 }}>2.800</p>
            <p style={{ fontSize: 9, color: muted, marginTop: 1 }}>Türk Lirası</p>
          </div>
          <div
            className="glass-card"
            style={{
              borderRadius: 18,
              padding: "12px 10px",
              border: "1px solid rgba(200,80,100,0.3)",
            }}
          >
            <p style={{ fontSize: 7, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#c45878", marginBottom: 4 }}>Risk</p>
            <p style={{ fontSize: 21, fontWeight: 800, color: "#b03050", letterSpacing: "-0.03em", lineHeight: 1 }}>1.200</p>
            <p style={{ fontSize: 9, color: "#c45878", marginTop: 1 }}>Türk Lirası</p>
          </div>
        </div>

        {/* Stats glass chips */}
        <div style={{ display: "flex", gap: 5, padding: "8px 12px 0" }}>
          {[
            { label: "5 onay", color: "#2a8a60" },
            { label: "2 riskli", color: "#b03050" },
            { label: "3 bekle", color: purple },
          ].map((c) => (
            <div
              key={c.label}
              className="glass-card"
              style={{ borderRadius: 99, padding: "4px 10px", fontSize: 9, fontWeight: 700, color: c.color }}
            >
              {c.label}
            </div>
          ))}
          <div
            className="glass-card"
            style={{ borderRadius: 99, padding: "4px 10px", fontSize: 9, color: muted, marginLeft: "auto" }}
          >
            4 sa
          </div>
        </div>

        {/* Flow */}
        <div
          className="glass-card"
          style={{ margin: "8px 12px 0", borderRadius: 18, padding: "10px 12px" }}
        >
          <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: lavender, marginBottom: 8 }}>Koruma Akışı</p>
          {["Riski gör", "Boş saati koru", "Müşteriyi değerlendir", "Mesajı hazırla"].map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: i < 3 ? 6 : 0 }}>
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: i === 0 ? purple : "rgba(124,92,191,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 9,
                  fontWeight: 700,
                  color: i === 0 ? "#fff" : lavender,
                  flexShrink: 0,
                  boxShadow: i === 0 ? "0 2px 8px rgba(124,92,191,0.35)" : "none",
                }}
              >
                {i + 1}
              </div>
              <p style={{ fontSize: 10, color: i === 0 ? dk : muted, fontWeight: i === 0 ? 600 : 400 }}>{s}</p>
            </div>
          ))}
        </div>

        {/* Alert glass */}
        <div
          className="glass-card"
          style={{
            margin: "8px 12px 0",
            borderRadius: 16,
            padding: "9px 12px",
            border: "1.5px solid rgba(200,70,90,0.35)",
            background: "rgba(255,240,244,0.6)",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: "50%",
              background: "#c04060",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              boxShadow: "0 2px 10px rgba(192,64,96,0.4)",
            }}
          >
            <span style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>!</span>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: "#b03050" }}>14:30 randevusu riskli</p>
            <p style={{ fontSize: 9, color: muted }}>Hemen harekete geç</p>
          </div>
          <div
            style={{
              background: purple,
              color: "#fff",
              fontSize: 9,
              fontWeight: 700,
              padding: "5px 10px",
              borderRadius: 99,
              boxShadow: "0 2px 10px rgba(124,92,191,0.4)",
            }}
          >
            Koru
          </div>
        </div>

        {/* Glass bottom nav */}
        <div style={{ flex: 1 }} />
        <div
          className="glass-card"
          style={{
            margin: "0 12px 16px",
            borderRadius: 99,
            display: "flex",
            justifyContent: "space-around",
            padding: "8px 10px",
          }}
        >
          {[
            { label: "Bugün", icon: <IconClock color={purple} />, active: true },
            { label: "Takvim", icon: <IconCal color={muted as string} /> },
            { label: "Müşteriler", icon: <IconPeople color={muted as string} /> },
            { label: "Kalkan", icon: <IconShield color={muted as string} /> },
            { label: "Salon", icon: <IconStore color={muted as string} /> },
          ].map((t) => (
            <div key={t.label} className={t.active ? "c2-nav-active" : ""} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
              {t.icon}
              <span style={{ fontSize: 7, fontWeight: t.active ? 700 : 500, color: t.active ? purple : (muted as string) }}>{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Phone>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   CONCEPT 3 — Riso Boutique Orange/Green
══════════════════════════════════════════════════════════════════════════ */
function C3() {
  const cream = "#f5f0e0";
  const ink = "#2a2018";
  const orange = "#e84a2f";
  const green = "#5a7a3a";
  const amber = "#d4762a";
  const inkMuted = "rgba(42,32,24,0.45)";

  return (
    <Phone chromeColor="#8a7060" screenBg={cream}>
      <div className="riso-screen" style={{ height: "100%", position: "relative", overflow: "hidden" }}>
        {/* Status */}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "36px 18px 4px", fontSize: 11, fontWeight: 800, color: ink }}>
          <span>09:41</span>
          <span style={{ fontSize: 10 }}>■■■</span>
        </div>

        {/* Bold stamp header */}
        <div
          style={{
            padding: "10px 16px 12px",
            borderBottom: `3px solid ${ink}`,
            background: cream,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <p
                style={{
                  fontSize: 15,
                  fontWeight: 900,
                  color: ink,
                  textTransform: "uppercase",
                  letterSpacing: "-0.01em",
                  lineHeight: 1.1,
                }}
              >
                Işıl Beauty
              </p>
              <p style={{ fontSize: 9, fontWeight: 700, color: inkMuted, textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 2 }}>Studio</p>
            </div>
            {/* Stamp-style date badge */}
            <div
              style={{
                border: `2px solid ${ink}`,
                borderRadius: 6,
                padding: "4px 8px",
                textAlign: "center",
                background: "transparent",
              }}
            >
              <p style={{ fontSize: 13, fontWeight: 900, color: ink, lineHeight: 1 }}>28</p>
              <p style={{ fontSize: 7, fontWeight: 800, color: inkMuted, textTransform: "uppercase", letterSpacing: "0.1em" }}>Haz</p>
              <p style={{ fontSize: 7, fontWeight: 800, color: inkMuted, textTransform: "uppercase", letterSpacing: "0.1em" }}>Paz</p>
            </div>
          </div>
        </div>

        {/* KPI stamp boxes */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, borderBottom: `2px solid ${ink}` }}>
          {/* Green protected */}
          <div
            style={{
              padding: "10px 12px",
              borderRight: `2px solid ${ink}`,
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 6,
                right: 6,
                width: 20,
                height: 20,
                borderRadius: "50%",
                border: `2px solid ${green}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: 8, color: green, fontWeight: 900 }}>✓</span>
            </div>
            <p style={{ fontSize: 7, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: green, marginBottom: 3 }}>Korunan</p>
            <p style={{ fontSize: 23, fontWeight: 900, color: ink, lineHeight: 1, letterSpacing: "-0.03em" }}>2.800</p>
            <p style={{ fontSize: 8, color: inkMuted, marginTop: 1 }}>Türk Lirası</p>
          </div>
          {/* Red risk */}
          <div style={{ padding: "10px 12px", position: "relative" }}>
            <div
              style={{
                position: "absolute",
                top: 6,
                right: 6,
                width: 20,
                height: 20,
                borderRadius: "50%",
                border: `2px solid ${orange}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: 9, color: orange, fontWeight: 900 }}>!</span>
            </div>
            <p style={{ fontSize: 7, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: orange, marginBottom: 3 }}>Risk</p>
            <p style={{ fontSize: 23, fontWeight: 900, color: orange, lineHeight: 1, letterSpacing: "-0.03em" }}>1.200</p>
            <p style={{ fontSize: 8, color: orange, marginTop: 1, opacity: 0.7 }}>Türk Lirası</p>
          </div>
        </div>

        {/* Stats stamp circles */}
        <div style={{ display: "flex", gap: 0, borderBottom: `2px solid ${ink}` }}>
          {[
            { n: "5", label: "Onay", color: green },
            { n: "2", label: "Risk", color: orange },
            { n: "3", label: "Bekle", color: amber },
          ].map((s, i) => (
            <div
              key={s.label}
              style={{
                flex: 1,
                padding: "8px 4px",
                borderRight: i < 2 ? `2px solid ${ink}` : "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
              }}
            >
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  border: `2px solid ${s.color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 900, color: s.color }}>{s.n}</span>
              </div>
              <span style={{ fontSize: 7, fontWeight: 800, color: inkMuted, textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</span>
            </div>
          ))}
          {/* Time saved */}
          <div
            style={{
              flex: 1,
              padding: "8px 4px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
            }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                background: ink,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 900, color: cream }}>4h</span>
            </div>
            <span style={{ fontSize: 7, fontWeight: 800, color: inkMuted, textTransform: "uppercase", letterSpacing: "0.08em" }}>Kazanıldı</span>
          </div>
        </div>

        {/* Koruma flow */}
        <div style={{ padding: "8px 16px 0" }}>
          <p
            style={{
              fontSize: 9,
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: ink,
              marginBottom: 6,
              borderBottom: `1.5px solid ${ink}`,
              paddingBottom: 4,
            }}
          >
            Koruma Akışı
          </p>
          {[
            { step: "01", text: "Riski gör", color: orange, active: true },
            { step: "02", text: "Boş saati koru", color: inkMuted, active: false },
            { step: "03", text: "Müşteriyi değerlendir", color: inkMuted, active: false },
            { step: "04", text: "Mesajı hazırla", color: inkMuted, active: false },
          ].map((s) => (
            <div key={s.step} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
              <span
                style={{
                  fontSize: 8,
                  fontWeight: 900,
                  color: s.active ? orange : inkMuted,
                  fontFamily: "monospace",
                  minWidth: 18,
                }}
              >
                {s.step}
              </span>
              <span
                style={{
                  flex: 1,
                  height: 0,
                  borderTop: `1px ${s.active ? "solid" : "dashed"} ${s.active ? orange : "rgba(42,32,24,0.2)"}`,
                }}
              />
              <span style={{ fontSize: 10, fontWeight: s.active ? 800 : 500, color: s.active ? ink : inkMuted }}>{s.text}</span>
            </div>
          ))}
        </div>

        {/* Alert stamp */}
        <div
          style={{
            margin: "6px 16px 0",
            border: `2px solid ${orange}`,
            borderRadius: 6,
            padding: "8px 10px",
            background: "rgba(232,74,47,0.05)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <p style={{ fontSize: 10, fontWeight: 900, color: orange, textTransform: "uppercase", letterSpacing: "0.04em" }}>Acil: 14:30</p>
            <p style={{ fontSize: 9, fontWeight: 500, color: inkMuted, marginTop: 1 }}>randevusu riskli</p>
          </div>
          <div
            style={{
              background: orange,
              color: cream,
              fontSize: 8,
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              padding: "5px 10px",
              borderRadius: 4,
            }}
          >
            Koru
          </div>
        </div>

        {/* Bottom nav - flat riso style */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            borderTop: `3px solid ${ink}`,
            background: cream,
            display: "flex",
            justifyContent: "space-around",
            padding: "6px 4px 10px",
          }}
        >
          {[
            { label: "Bugün", active: true },
            { label: "Takvim", active: false },
            { label: "Müşteriler", active: false },
            { label: "Kalkan", active: false },
            { label: "Salon", active: false },
          ].map((t) => (
            <div key={t.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
              <div
                style={{
                  width: t.active ? 18 : 12,
                  height: t.active ? 18 : 12,
                  borderRadius: "50%",
                  border: `2px solid ${t.active ? orange : inkMuted}`,
                  background: t.active ? orange : "transparent",
                }}
              />
              <span
                style={{
                  fontSize: 7,
                  fontWeight: t.active ? 900 : 600,
                  color: t.active ? ink : inkMuted,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                }}
              >
                {t.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Phone>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   CONCEPT 4 — Dark Emerald Luxury
══════════════════════════════════════════════════════════════════════════ */
function C4() {
  const bg = "#090e0b";
  const emerald = "#2d6a4f";
  const brightEmerald = "#52b788";
  const champagne = "#d4af7a";
  const text = "#e8f5ee";
  const muted = "rgba(232,245,238,0.42)";
  const danger = "#cf5454";

  return (
    <Phone chromeColor="#111a14" screenBg={bg}>
      {/* Subtle emerald gradient bloom */}
      <div
        style={{
          position: "absolute",
          top: -60,
          right: -60,
          width: 200,
          height: 200,
          background: `radial-gradient(circle,rgba(45,106,79,0.22) 0%,transparent 70%)`,
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", zIndex: 1, height: "100%", display: "flex", flexDirection: "column" }}>
        {/* Status */}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "36px 18px 4px", fontSize: 11, fontWeight: 500, color: muted }}>
          <span style={{ color: text }}>09:41</span>
          <span style={{ fontSize: 10, letterSpacing: 2 }}>●●● ▮▮▮</span>
        </div>

        {/* Header */}
        <div style={{ padding: "10px 16px 12px", borderBottom: `1px solid rgba(82,183,136,0.12)` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <p style={{ fontSize: 16, fontWeight: 600, color: champagne, letterSpacing: "0.01em", lineHeight: 1.2 }}>
                Işıl Beauty Studio
              </p>
              <p style={{ fontSize: 10, color: muted, marginTop: 3, letterSpacing: "0.05em" }}>28 Haziran, Pazar</p>
            </div>
            <div
              style={{
                background: "rgba(82,183,136,0.12)",
                border: "1px solid rgba(82,183,136,0.3)",
                color: brightEmerald,
                fontSize: 8,
                fontWeight: 700,
                letterSpacing: "0.1em",
                padding: "4px 9px",
                borderRadius: 99,
              }}
            >
              KORUMA AKTIF
            </div>
          </div>
          {/* Thin emerald line */}
          <div
            style={{
              height: 1,
              marginTop: 10,
              background: `linear-gradient(90deg, ${brightEmerald}, rgba(82,183,136,0))`,
              borderRadius: 1,
            }}
          />
        </div>

        {/* KPI dark glass cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: "10px 14px 0" }}>
          <div
            className="dark-glass"
            style={{
              borderRadius: 18,
              padding: "12px 10px",
              animation: "glow-emerald 3s ease-in-out infinite",
              borderColor: "rgba(82,183,136,0.16)",
            }}
          >
            <p style={{ fontSize: 7, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: brightEmerald, marginBottom: 4 }}>Korunan</p>
            <p style={{ fontSize: 21, fontWeight: 700, color: champagne, letterSpacing: "-0.03em", lineHeight: 1 }}>2.800</p>
            <p style={{ fontSize: 9, color: muted, marginTop: 2 }}>Türk Lirası</p>
          </div>
          <div
            className="dark-glass"
            style={{
              borderRadius: 18,
              padding: "12px 10px",
              borderColor: `rgba(207,84,84,0.2)`,
              boxShadow: "inset 0 1px 0 rgba(207,84,84,0.1), 0 2px 12px rgba(0,0,0,0.3)",
            }}
          >
            <p style={{ fontSize: 7, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: danger, marginBottom: 4 }}>Risk</p>
            <p style={{ fontSize: 21, fontWeight: 700, color: danger, letterSpacing: "-0.03em", lineHeight: 1 }}>1.200</p>
            <p style={{ fontSize: 9, color: "rgba(207,84,84,0.6)", marginTop: 2 }}>Türk Lirası</p>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 6, padding: "8px 14px 0", flexWrap: "wrap" }}>
          {[
            { label: "5 onaylandı", color: brightEmerald, bg: "rgba(82,183,136,0.1)" },
            { label: "2 riskli", color: danger, bg: "rgba(207,84,84,0.1)" },
            { label: "3 bekliyor", color: champagne, bg: "rgba(212,175,122,0.1)" },
          ].map((c) => (
            <span
              key={c.label}
              style={{
                fontSize: 9,
                fontWeight: 600,
                background: c.bg,
                color: c.color,
                padding: "4px 9px",
                borderRadius: 99,
                border: `1px solid ${c.color}22`,
              }}
            >
              {c.label}
            </span>
          ))}
          <span style={{ fontSize: 9, color: muted, marginLeft: "auto", display: "flex", alignItems: "center", gap: 3 }}>
            <IconClock color={brightEmerald} />
            <span style={{ color: brightEmerald }}>4 sa</span>
          </span>
        </div>

        {/* Flow dark card */}
        <div
          className="dark-glass"
          style={{ margin: "8px 14px 0", borderRadius: 16, padding: "10px 12px" }}
        >
          <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: brightEmerald, marginBottom: 8 }}>Koruma Akışı</p>
          {["Riski gör", "Boş saati koru", "Müşteriyi değerlendir", "Mesajı hazırla"].map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: i < 3 ? 6 : 0 }}>
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: i === 0 ? emerald : "rgba(82,183,136,0.08)",
                  border: `1px solid ${i === 0 ? brightEmerald : "rgba(82,183,136,0.2)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 9,
                  fontWeight: 700,
                  color: i === 0 ? brightEmerald : muted,
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </div>
              <p style={{ fontSize: 10, color: i === 0 ? text : muted, fontWeight: i === 0 ? 600 : 400 }}>{s}</p>
            </div>
          ))}
        </div>

        {/* Alert dark card */}
        <div
          className="dark-glass"
          style={{
            margin: "8px 14px 0",
            borderRadius: 14,
            padding: "9px 12px",
            borderColor: `rgba(207,84,84,0.25)`,
            boxShadow: `inset 0 1px 0 rgba(207,84,84,0.12), 0 2px 12px rgba(0,0,0,0.3)`,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: "50%",
              background: "rgba(207,84,84,0.15)",
              border: `1px solid rgba(207,84,84,0.3)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span style={{ color: danger, fontSize: 12, fontWeight: 700 }}>!</span>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 10, fontWeight: 600, color: danger }}>14:30 randevusu riskli</p>
            <p style={{ fontSize: 9, color: muted }}>Acil aksiyon gerekli</p>
          </div>
          <div
            style={{
              background: champagne,
              color: "#1a1208",
              fontSize: 9,
              fontWeight: 700,
              padding: "5px 10px",
              borderRadius: 99,
              letterSpacing: "0.04em",
            }}
          >
            Koru
          </div>
        </div>

        {/* Bottom nav */}
        <div style={{ flex: 1 }} />
        <div
          className="dark-glass"
          style={{
            margin: "0 14px 16px",
            borderRadius: 99,
            display: "flex",
            justifyContent: "space-around",
            padding: "8px 8px",
          }}
        >
          {[
            { label: "Bugün", icon: <IconClock color={brightEmerald} />, active: true },
            { label: "Takvim", icon: <IconCal color={muted as string} /> },
            { label: "Müşteriler", icon: <IconPeople color={muted as string} /> },
            { label: "Kalkan", icon: <IconShield color={muted as string} /> },
            { label: "Salon", icon: <IconStore color={muted as string} /> },
          ].map((t) => (
            <div key={t.label} className={t.active ? "c4-nav-active" : ""} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
              {t.icon}
              <span style={{ fontSize: 7, fontWeight: t.active ? 700 : 400, color: t.active ? brightEmerald : (muted as string) }}>{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Phone>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   PAGE ROOT
══════════════════════════════════════════════════════════════════════════ */
export default function DesignLabV2Page() {
  if (process.env.NODE_ENV === "production") redirect("/bugun");
  return (
    <>
      <style>{css}</style>
      <div
        className="dlv2"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 60,
          overflowY: "auto",
          background: "#0c0b0a",
          fontFamily: "var(--font-geist-sans, system-ui, sans-serif)",
          color: "#fff",
        }}
      >
        {/* Lab header */}
        <div
          style={{
            position: "sticky",
            top: 0,
            zIndex: 2,
            background: "rgba(12,11,10,0.92)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            padding: "14px 24px",
          }}
        >
          <div style={{ maxWidth: 1380, margin: "0 auto", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "-0.02em" }}>Salon Kalkanı</span>
            <span style={{ width: 1, height: 13, background: "rgba(255,255,255,0.15)", flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.38)", fontWeight: 500 }}>Design Lab v2</span>
            <span style={{ flex: 1 }} />
            <span
              style={{
                fontSize: 9,
                fontWeight: 700,
                color: "rgba(255,255,255,0.2)",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              4 radikal kavram
            </span>
          </div>
        </div>

        {/* Concept grid */}
        <div className="dlv2-grid">
          <ConceptCard
            number="Kavram 01"
            title="Pink Mauve Beauty Luxe"
            sub="Mauve, pembe, sampanya. Feminen ama kurumsal. Turk guzellik salonu icin sicak ve premium."
          >
            <C1 />
          </ConceptCard>

          <ConceptCard
            number="Kavram 02"
            title="Purple Liquid Glass Salon OS"
            sub="Lavanta, incimsi beyaz, cam yuzeyler. Modern SaaS hissi, parlayan KPI kartlari."
          >
            <C2 />
          </ConceptCard>

          <ConceptCard
            number="Kavram 03"
            title="Riso Boutique Orange/Green"
            sub="Krem kagit, turuncu damga, mute yesil. En karakterli kavram. Butik kimlik."
          >
            <C3 />
          </ConceptCard>

          <ConceptCard
            number="Kavram 04"
            title="Dark Emerald Luxury"
            sub="Obsidyen, derin zumrut, sampanya. Yuksek kontrast. Luks klinik hissi."
          >
            <C4 />
          </ConceptCard>
        </div>
      </div>
    </>
  );
}
