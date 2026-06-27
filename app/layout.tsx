import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ConfigProvider } from "@/components/config-provider";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "AutoPulse AI — AI-Powered Auto Garage & Mechanic",
  description:
    "Smarter diagnostics, honest repairs, and an AI mechanic that explains every step. Oil changes, brakes, diagnostics, tires, engine and AC service.",
  keywords: [
    "auto garage",
    "car repair",
    "AI mechanic",
    "oil change",
    "brake repair",
    "diagnostics",
  ],
  openGraph: {
    title: "AutoPulse AI — AI-Powered Auto Garage",
    description:
      "Smarter diagnostics. Honest repairs. Your car, understood — powered by AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ConfigProvider>{children}</ConfigProvider>
      </body>
    </html>
  );
}
