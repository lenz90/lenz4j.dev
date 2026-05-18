import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lizardo Mamani | Senior Java Backend Engineer",
  description:
    "Bilingual living CV for Lizardo Mamani, Senior Java Backend Engineer focused on APIs, payments, distributed systems and cloud-oriented platforms.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html data-theme="dark" lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
