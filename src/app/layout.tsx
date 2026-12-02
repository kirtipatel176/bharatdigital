import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari, Noto_Sans_Gujarati } from "next/font/google";
import "./globals.css";
import { PortalProvider } from "@/lib/context/portal-context";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { MainHeader } from "@/components/layout/MainHeader";
import { MainFooter } from "@/components/layout/MainFooter";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

const notoGujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-gujarati",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bharat Digital — The Nation. The People. The Future.",
    template: "%s | Bharat Digital",
  },
  description:
    "An independent, modern national information portal concept exploring India's democracy, states, schemes, economy, science, and cultural heritage.",
  keywords: [
    "Bharat Digital",
    "India information portal",
    "Indian states and union territories",
    "Government schemes India",
    "Constitution of India",
  ],
  icons: {
    icon: [
      { url: "/assets/brand/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/assets/brand/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/assets/brand/app-icon/apple-touch-icon.png",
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
      className={`${inter.variable} ${notoDevanagari.variable} ${notoGujarati.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#1D1D1F]">
        <PortalProvider>
          <UtilityBar />
          <MainHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <MainFooter />
        </PortalProvider>
      </body>
    </html>
  );
}
