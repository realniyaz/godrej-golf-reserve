import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import FloatingActions from "./components/FloatingActions";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B4F3A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Godrej Golf Reserve | 1, 2 & 3 BHK Golf-Course Homes in Greater Noida",
  description:
    "Discover Godrej Golf Reserve at Sector DMIC-1, Greater Noida. A 23.2-acre integrated township anchored by a 9-hole golf course. 1, 2 & 3 BHK residences starting ₹1.35 Cr*. UP RERA: UPRERAPRJ800585/12/2026.",
  keywords: [
    "Godrej Golf Reserve",
    "Godrej Golf Reserve Greater Noida",
    "Godrej Global Business City",
    "Godrej Properties DMIC Greater Noida",
    "1 2 3 BHK Flats Greater Noida",
    "9 Hole Golf Course Apartments Noida",
    "UPRERAPRJ800585/12/2026",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Godrej Golf Reserve",
    title: "Godrej Golf Reserve | Your World. Your Move.",
    description:
      "23.2-acre golf-centric residential township in Sector DMIC-1, Greater Noida with a 9-hole golf course. 1, 2 & 3 BHK residences. Possession Sept 2031.",
    images: [
      {
        url: "/images/banner1.png",
        width: 1200,
        height: 630,
        alt: "Godrej Golf Reserve Greater Noida — 9-Hole Golf Course Residences",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Godrej Golf Reserve | Greater Noida",
    description:
      "1, 2 & 3 BHK luxury residences centered around a 9-hole golf course in Sector DMIC-1, Greater Noida.",
    images: ["/images/banner1.png"],
  },
  other: {
    "rera-registration": "UPRERAPRJ800585/12/2026",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="font-sans bg-canvas text-ink antialiased selection:bg-fairway selection:text-white">
        {children}
        <FloatingActions/>
      </body>
    </html>
  );
}