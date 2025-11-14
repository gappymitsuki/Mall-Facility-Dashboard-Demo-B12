/**
 * Root Layout
 * Global layout and metadata for the application
 */

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gappy Mall Analytics Dashboard",
  description:
    "Gap-time & QR Conversion Demo for Commercial Facilities - See how QR entry points drive gap-time usage and activity bookings",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
