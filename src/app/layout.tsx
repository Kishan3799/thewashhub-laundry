import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "./LenisProvider";
import { BookingProvider } from "@/context/BookingContext";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Wash Hub Laundry — Premium Laundry & Dry Cleaning Service",
  description:
    "Experience premium laundry with door-to-door pickup, expert cleaning, and on-time delivery. Book your first pickup today with The Wash Hub Laundry.",
  keywords:
    "laundry service, dry cleaning, pickup delivery, premium laundry, wash hub",
  openGraph: {
    title: "The Wash Hub Laundry",
    description: "Premium laundry delivered to your door.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`} suppressHydrationWarning>
      <body
        style={{ fontFamily: "var(--font-inter), sans-serif" }}
        className="bg-navy text-off-white antialiased"
        suppressHydrationWarning
      >
        <LenisProvider>
          <BookingProvider>
            {children}
          </BookingProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
