import type { Metadata } from "next";
import Link from "next/link";
import { Cormorant_Garamond, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JB Studios | Websites for Businesses",
  description: "Modern, conversion-focused websites for service businesses, consultants, and studios.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${cormorant.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-transparent text-stone-950">
        <header className="sticky top-0 z-50 border-b border-white/10 bg-stone-950/88 text-white backdrop-blur-2xl">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-8 lg:px-12">
            <Link href="/" className="text-sm font-semibold uppercase tracking-[0.34em] text-white">
              JB Studios
            </Link>
            <nav className="flex flex-wrap items-center gap-2 text-sm text-white">
              <Link className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white" href="/">
                Home
              </Link>
              <Link className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white" href="/services">
                Services
              </Link>
              <Link className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white" href="/work">
                Work
              </Link>
              <Link className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white" href="/about">
                About
              </Link>
              <Link className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white" href="/contact">
                Contact
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-white/10 bg-stone-950 text-white">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-6 py-8 text-sm sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
            <p>JB Studios builds polished websites for businesses.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/" className="transition hover:text-white">Home</Link>
              <Link href="/services" className="transition hover:text-white">Services</Link>
              <Link href="/work" className="transition hover:text-white">Work</Link>
              <Link href="/about" className="transition hover:text-white">About</Link>
              <Link href="/contact" className="transition hover:text-white">Contact</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
