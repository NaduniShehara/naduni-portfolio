import type { Metadata } from "next";
import { Barlow_Condensed, Cormorant_Garamond, Inter } from "next/font/google";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { profileData } from "@/data/profile";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "N.S Jayathilake | Software Developer",
    template: "%s | N.S Jayathilake",
  },
  description:
    "Portfolio of N.S Jayathilake, a Computer Science and Technology undergraduate and Software Developer building reliable, user-focused digital solutions across backend engineering, full-stack development, and emerging technologies.",
  keywords: [
    "N.S Jayathilake",
    "Software Developer",
    "Full-Stack Development",
    "Java",
    "Spring Boot",
    "Uva Wellassa University of Sri Lanka",
    "IEEE WIE Webmaster",
    "Portfolio",
  ],
  authors: [{ name: profileData.displayName }],
  creator: profileData.displayName,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "N.S Jayathilake | Software Developer",
    description:
      "Portfolio of N.S Jayathilake, a Computer Science and Technology undergraduate and Software Developer focused on reliable, user-focused digital solutions.",
    siteName: "N.S Jayathilake Portfolio",
    images: [
      {
        url: profileData.portraitPath,
        width: 960,
        height: 1200,
        alt: profileData.portraitAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "N.S Jayathilake | Software Developer",
    description:
      "Computer Science and Technology undergraduate and Software Developer building reliable, user-focused software solutions.",
    images: [profileData.portraitPath],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F3F0] text-[#242424] font-sans text-[15.5px] sm:text-base">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#161513] focus:text-[#FFFFFF] focus:px-4 focus:py-2 focus:text-xs focus:tracking-widest focus:uppercase focus:border focus:border-[#C6A477]"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
