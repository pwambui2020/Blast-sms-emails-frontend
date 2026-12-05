
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blast Hub | Bulk SMS & Email",
  description: "Manage and send bulk SMS and email campaigns with Blast Hub.",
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
