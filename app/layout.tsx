import type { Metadata, Viewport } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://manali-leh.vercel.app"),
  title: {
    default: "Manali → Leh: 430 km over four passes",
    template: "%s · Manali → Leh",
  },
  description:
    "A scroll-driven ride down the Manali to Leh highway, and a day-by-day planner that turns 6 to 10 days into a route with real distances, riding times and sleeping altitudes.",
  keywords: [
    "Manali Leh highway",
    "Ladakh road trip",
    "motorcycle trip planner",
    "itinerary",
    "Baralacha La",
    "Tanglang La",
  ],
  openGraph: {
    title: "Manali → Leh: 430 km over four passes",
    description:
      "Ride the highway as you scroll, then plan it: pick 6 to 10 days and get a day-by-day route with real distances and sleeping altitudes.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manali → Leh: 430 km over four passes",
    description:
      "A scroll-driven ride down the Manali to Leh highway, and a planner for it.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f1e6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
