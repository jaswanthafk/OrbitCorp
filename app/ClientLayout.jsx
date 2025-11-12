"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";

export default function ClientLayout({ children }) {
  return (
    <>
      <Header />
      <main className="min-h-screen overflow-x-hidden">{children}</main>
      <Footer />
      <Analytics />
    </>
  );
}
