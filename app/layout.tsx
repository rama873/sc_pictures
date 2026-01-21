import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SC Pictures | Nature & Wildlife Photography",
  description:
    "Capturing the raw beauty of wildlife and nature. Professional nature and wildlife photography featuring stunning images from expeditions around the world.",
  keywords: [
    "wildlife photography",
    "nature photography",
    "wildlife photographer",
    "nature photographer",
    "safari photography",
    "bird photography",
    "landscape photography",
  ],
  authors: [{ name: "SC Pictures" }],
  openGraph: {
    title: "SC Pictures | Nature & Wildlife Photography",
    description:
      "Capturing the raw beauty of wildlife and nature through the lens.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[var(--bg-primary)]`}
      >
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
