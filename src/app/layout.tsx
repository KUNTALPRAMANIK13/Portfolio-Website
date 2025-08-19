import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kuntal Pramanik — Backend • Cloud • DevOps",
  description:
    "Fresher portfolio focused on backend engineering, cloud infrastructure, and DevOps. Microsoft Azure Fundamentals (AZ-900) certified. Projects, resume, and contact.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Kuntal Pramanik — Backend • Cloud • DevOps",
    description:
      "Fresher portfolio focused on backend, cloud, and DevOps (AZ-900 certified) — projects, resume, and ways to get in touch.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kuntal Pramanik — Backend • Cloud • DevOps",
    description:
      "Fresher portfolio focused on backend, cloud, and DevOps (AZ-900 certified) — projects, resume, and contact.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
  <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${geistMono.variable} antialiased`}>
        {/* No client theme persistence; follow system preference */}
        <Header />
        <main className="mx-auto max-w-5xl px-4 py-8 sm:py-12">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
