import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vishal Lodhiya | QA Automation Engineer / SDET",
  description: "QA Automation Engineer / SDET with 4+ years of experience delivering scalable, enterprise-grade automation solutions. Specialized in Selenium, Java, C#, BDD, and Test Automation Architecture.",
  keywords: ["QA Automation Engineer", "SDET", "Selenium", "Java", "C#", "BDD", "Cucumber", "Test Automation", "ISTQB Certified"],
  authors: [{ name: "Vishal Lodhiya" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Vishal Lodhiya | QA Automation Engineer / SDET",
    description: "QA Automation Engineer with 4+ years delivering enterprise-grade automation solutions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishal Lodhiya | QA Automation Engineer / SDET",
    description: "QA Automation Engineer with 4+ years delivering enterprise-grade automation solutions",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
