import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "DecodeX – AI Exam Intelligence",
  description:
    "AI-powered exam pattern analysis. Upload past question papers and get topic frequency insights, study plans, and predicted high-yield topics to ace your exams.",
  keywords: "exam preparation, AI study planner, question paper analysis, topic frequency, syllabus mapping",
  openGraph: {
    title: "DecodeX – AI Exam Intelligence",
    description: "Analyze past question papers with AI. Predict important topics. Study smarter.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full antialiased w-full">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            className: "toast",
            duration: 4000,
            style: {
              background: "#111827",
              color: "#f1f5f9",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "12px",
              fontSize: "14px",
            },
          }}
        />
      </body>
    </html>
  );
}
