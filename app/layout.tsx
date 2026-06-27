import type { Metadata } from "next";
import { Inter, Cairo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ConfigProvider } from "@/components/config-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AutoPulse AI — Garage Management CRM",
  description:
    "A modern bilingual CRM and operations dashboard for auto repair shops: work orders, customers, vehicles, inventory, revenue, and an AI assistant.",
  keywords: [
    "garage CRM",
    "auto shop software",
    "work orders",
    "Kuwait",
    "repair shop dashboard",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${cairo.variable} ${mono.variable} font-sans antialiased`}
      >
        <ConfigProvider>{children}</ConfigProvider>
      </body>
    </html>
  );
}
