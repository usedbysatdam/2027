import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import IntroLoader from "@/components/providers/IntroLoader";
import MotionProvider from "@/components/providers/MotionProvider";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { profile } from "@/data/profile";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const title = `${profile.name} — ${profile.role}`;
const description =
  "Portfolio of Satria, a creative developer building playful, considered web experiences with sharp typography, motion and a little 3D.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: `%s — ${profile.name}`,
  },
  description,
  applicationName: "satt — portfolio",
  authors: [{ name: profile.name }],
  creator: profile.name,
  keywords: [
    "Satria",
    "creative developer",
    "portfolio",
    "front-end developer",
    "interface design",
    "web design",
    "WebGL",
    "Three.js",
    "Next.js",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "satt — portfolio",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-svh bg-bg font-sans text-ink antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <SmoothScroll />
        <IntroLoader />

        <MotionProvider>
          <Navbar />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </MotionProvider>

        {/* Subtle film grain over everything, below the intro curtain */}
        <div
          aria-hidden="true"
          className="grain pointer-events-none fixed inset-0 z-[110] opacity-[0.05] mix-blend-soft-light"
        />
      </body>
    </html>
  );
}
