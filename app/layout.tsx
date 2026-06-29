import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import BottomNav from "@/components/BottomNav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Salon Kalkanı",
  description: "Güzellik salonları için no-show, kapora ve WhatsApp randevu koruma paneli.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#b05a72",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground sm:bg-[#d8c4c8]">
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col pb-28 sm:my-8 sm:h-[calc(100vh-64px)] sm:flex-none sm:overflow-hidden sm:overflow-y-auto sm:rounded-[32px] sm:bg-background sm:shadow-[0_0_0_1px_rgba(176,90,114,0.12),0_8px_48px_rgba(42,21,32,0.28),0_24px_80px_rgba(42,21,32,0.16)]">
          {children}
        </div>
        <BottomNav />
      </body>
    </html>
  );
}
