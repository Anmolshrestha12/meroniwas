import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MeroNiwas",
  description: "Login and Register Module",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}