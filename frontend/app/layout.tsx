import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Chatbot from "@/components/Chatbot"; // ✅ Add this import

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PropertyFinder - Find Your Dream Home",
  description: "Browse and discover properties all in one place",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-[#f4f9ff]`}>
        <Header />
        {children}
        <Chatbot /> 
      </body>
    </html>
  );
}

