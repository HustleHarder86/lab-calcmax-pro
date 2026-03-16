import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CalcMax Pro — Premium Calculator Suite",
  description: "Save, export, and compare calculations with CalcMax Pro. Mortgage, compound interest, freelancer rate calculators with premium features.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">{children}</body>
    </html>
  );
}
