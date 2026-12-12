import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DRIOL // VAULT — AI Scope, Milestone & Escrow OS",
  description:
    "AI-powered client proposal, scope guard, pgvector memory, Paystack/Stripe escrow, and Resend/MCP workspace by Daniel Olusodo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#070a12] text-slate-100">{children}</body>
    </html>
  );
}
