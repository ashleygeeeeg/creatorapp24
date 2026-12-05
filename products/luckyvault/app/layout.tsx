import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LuckyVault Casino | Product Preview",
  description: "LuckyVault casino platform preview. Real-money wagering is not enabled.",
  applicationName: "LuckyVault Casino",
  appleWebApp: { capable: true, title: "LuckyVault", statusBarStyle: "black-translucent" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
