import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SGRG Group — Building India's Infrastructure Backbone",
    template: "%s | SGRG Group",
  },
  description:
    "Over 25 years of excellence in construction materials trading, infrastructure logistics, commercial vehicle services, consumer brand distribution, and AI-driven behavioural intelligence.",
  metadataBase: new URL("https://sgrg.in"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "SGRG Group",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jost.variable}>
      <body className="font-[var(--font-jost)] antialiased">
        <LenisProvider>
          <ScrollProgressBar />
          <Header />
          <main>{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
