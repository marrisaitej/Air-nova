import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AirNova | Air Quality Intelligence",
  description: "Premium futuristic air quality intelligence dashboard for healthier living.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="min-h-full bg-[#050816] text-slate-50">{children}</body>
    </html>
  );
}
