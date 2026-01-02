import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Trump-Hollow Builders | Custom Remodeling & Woodworking Contractor",
    template: "%s | Trump-Hollow Builders"
  },
  description: "Full-service custom remodel contractor specializing in kitchens, baths, and high-end architectural woodworking. 100+ years combined experience. Making your dreams a reality.",
  keywords: [
    "custom remodel contractor",
    "kitchen remodeling",
    "bathroom renovation",
    "custom cabinetry",
    "architectural woodworking",
    "home additions",
    "built-ins",
    "custom stairways",
    "heirloom furniture"
  ],
  authors: [{ name: "Trump-Hollow Builders LLC" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Trump-Hollow Builders",
    title: "Trump-Hollow Builders | Custom Remodeling & Woodworking",
    description: "Full-service custom remodel contractor. Making your dreams a reality.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
