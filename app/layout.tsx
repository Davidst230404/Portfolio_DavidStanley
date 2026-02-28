import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LenisScroll from "@/components/animations/LenisScroll";

import Preloader from "@/components/animations/Preloader";
import CleanMonochromeBackground from "@/components/animations/CleanMonochromeBackground";
import PageTransition from "@/components/animations/PageTransition";
import ClickRipple from "@/components/ui/ClickRipple";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "David Stanley | Senior Fullstack Developer & Designer",
  description: "Interactive portfolio showcasing fullstack development and UI/UX design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} font-sans antialiased bg-black text-white selection:bg-white selection:text-black overflow-x-hidden`}
      >
        <div className="noise-bg mix-blend-overlay fixed inset-0 z-0 pointer-events-none w-screen h-screen"></div>
        <Preloader />
        <LenisScroll />
        <ClickRipple />
        <CleanMonochromeBackground />
        <Navbar />
        <PageTransition>
          {children}
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}

