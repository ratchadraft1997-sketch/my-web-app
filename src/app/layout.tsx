import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import "./globals.css";

const thaiFont = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-thai",
});

export const metadata: Metadata = {
  title: "Nakhon Nayok Trip | ท่องเที่ยวนครนายก",
  description: "เว็บแอปพลิเคชันแนะนำสถานที่ท่องเที่ยวและวางแผนทริปจังหวัดนครนายก",
  applicationName: "Nakhon Nayok Trip",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "เที่ยวนครนายก",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf8f1",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`h-full ${thaiFont.variable}`}>
      <body className="flex min-h-full flex-col bg-cream font-sans text-slate-900 antialiased selection:bg-forest-100 selection:text-forest-900">
        <Header />
        <main className="mx-auto w-full max-w-md flex-1 px-4 pb-28 sm:max-w-lg md:max-w-2xl">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
