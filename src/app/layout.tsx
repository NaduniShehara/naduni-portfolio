import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { profileData } from "@/data/profile";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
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
    default: "Naduni Jayathilake | Software Developer",
    template: "%s | Naduni Jayathilake",
  },
  description:
    "Portfolio of Naduni Jayathilake, a Computer Science and Technology undergraduate and Software Developer building reliable, user-focused digital solutions across backend engineering, full-stack development, and emerging technologies.",
  keywords: [
    "Naduni Jayathilake",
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
    title: "Naduni Jayathilake | Software Developer",
    description:
      "Portfolio of Naduni Jayathilake, a Computer Science and Technology undergraduate and Software Developer focused on reliable, user-focused digital solutions.",
    siteName: "Naduni Jayathilake Portfolio",
    images: [
      {
        url: profileData.portraitPath,
        width: 864,
        height: 1094,
        alt: profileData.portraitAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Naduni Jayathilake | Software Developer",
    description:
      "Computer Science and Technology undergraduate and Software Developer building reliable, user-focused software solutions.",
    images: [profileData.portraitPath],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F3F0] text-[#242424] font-sans text-[15.5px] sm:text-base leading-[1.65]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#161513] focus:text-[#FFFFFF] focus:px-4 focus:py-2 focus:rounded-md focus:text-xs focus:font-medium focus:border focus:border-[#C6A477]"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
