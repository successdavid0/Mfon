import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mfonusoro.com"),
  title: "Mfon Usoro — Web3 Growth & Community",
  description:
    "Mfon Usoro is a Web3 Growth Contributor, Community Manager, Content Strategist, Data Analyst, Software Tester, and Onboarder.",
  keywords: ["Web3", "Community Manager", "Content Strategist", "Growth", "Onboarding", "Software Tester", "Data Analyst", "Mfon Usoro"],
  authors: [{ name: "Mfon Usoro" }],
  openGraph: {
    title: "Mfon Usoro — Web3 Growth & Community",
    description: "Multi-skilled Web3 contributor — community, content, growth & more.",
    type: "website",
    images: [{ url: "/profile.jpg", width: 399, height: 399, alt: "Mfon Usoro" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mfon Usoro — Web3 Growth & Community",
    description: "Multi-skilled Web3 contributor — community, content, growth & more.",
    images: ["/profile.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
    other: [{ rel: "icon", url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#050505] text-[#f5f5f7]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
