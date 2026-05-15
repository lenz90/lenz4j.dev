import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lizardo Enrique Mamani Sanchez | Senior Java Backend Engineer",
  description:
    "Bilingual living CV for Lizardo Enrique Mamani Sanchez, Senior Java Backend Engineer focused on APIs, payments, distributed systems and cloud-oriented platforms.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
