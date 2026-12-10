import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/header";
import Footer from "@/components/footer";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import AnnouncementBar from "@/components/announcement-bar";
import MenuBar from "@/components/menubar";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tienda | Productos para todos los días",
  description: "Explora nuestra selección de productos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-[var(--background)] font-[Arial,Helvetica,sans-serif] text-[var(--foreground)] transition-[background-color,box-shadow] duration-300 ease-in-out">
        <ThemeProvider>
          <AnnouncementBar />

          <Header />

          <Suspense fallback={<div className="h-10 w-full animate-pulse bg-muted" />}>
            <MenuBar />
          </Suspense>

          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
