import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Yuvanika Studio — 3D Website Development & Realistic Cinematic Ad Generation",
  description:
    "Interactive 3D website development and realistic cinematic 3D/AI Ad Video generation wired directly to measurable commercial conversion across every industry.",
  openGraph: {
    title: "Yuvanika Studio — 3D Websites & Realistic Cinematic Ad Films",
    description:
      "Experience our live interactive 3D web stages and real-time cinematic ad films built for brands across all domains.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-950 overflow-x-hidden selection:bg-blue-100 selection:text-blue-950">
        <Navbar />
        <main className="flex-1 min-w-0">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
