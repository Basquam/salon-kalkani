import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          borderRadius: 40,
          background: "linear-gradient(135deg, #f8dde4 0%, #c87090 60%, #b05a72 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          fontSize: 64,
          fontWeight: 700,
          color: "#fff",
          letterSpacing: "-2px",
        }}
      >
        SK
      </div>
    ),
    { ...size },
  );
}
