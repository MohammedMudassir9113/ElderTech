import { Suspense } from "react";
import "./globals.css";
import { AppProvider } from "../components/AppProvider";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "ElderTech – Digital Literacy Portal for Elderly Citizens",
  description:
    "Empowering Elders Through Technology. Learn smartphone basics, internet, WhatsApp, safe digital payments, and online safety in English and Kannada.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AppProvider>
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
          <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
          <footer className="border-t border-slate-200 mt-16 py-6 text-center text-sm opacity-80">
            <p className="font-semibold">
              ElderTech — Empowering Elders Through Technology.
            </p>
            <p className="mt-1">
              VTU 45 • Sri Siddhartha School of Engineering, Tumakuru
            </p>
          </footer>
        </AppProvider>
      </body>
    </html>
  );
}
