import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fibe Technologies | Custom Software, Apps & Digital Solutions",
  description:
    "Premium IT services company building custom software, mobile apps, ERP systems, AI automation, SaaS products, cloud solutions, and digital transformation programs.",
  keywords: [
    "custom software development",
    "mobile app development",
    "ERP systems",
    "AI automation",
    "SaaS development",
    "IT services",
    "web application development",
  ],
  openGraph: {
    title: "Fibe Technologies | Software Built for Growth",
    description:
      "Custom software, apps, AI automation, ERP, CRM, POS, e-commerce, SaaS, and cloud solutions for modern businesses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
