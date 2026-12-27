
import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://scale-with-prabh-website.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Scale with Prabh | Digital Marketing & Creative Growth",
    template: "%s | Scale with Prabh",
  },

  description:
    "Scale with Prabh helps businesses grow online with SEO, Local SEO, website design, e-commerce, social media management, content creation and Meta Ads in Ludhiana, India.",

  keywords: [
    "Digital Marketing Agency Ludhiana",
    "Digital Marketing Services Ludhiana",
    "SEO Services Ludhiana",
    "Local SEO Expert",
    "Website Design Services",
    "E-commerce Website Design",
    "Social Media Management",
    "Meta Ads Management",
    "Content Creation",
    "Scale with Prabh",
  ],

  authors: [{ name: "Prabjot Kaur" }],
  creator: "Scale with Prabh",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  verification: {
    google: "gi71fMnBfGgps-TLW2zyV3bpoZ-5inVVhR1yamIODDQ",
  },

  openGraph: {
    title: "Scale with Prabh | Digital Marketing & Creative Growth",
    description:
      "We build brands. We create growth. Explore SEO, websites, social media and digital marketing services.",
    url: siteUrl,
    siteName: "Scale with Prabh",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Scale with Prabh | Digital Growth",
    description:
      "Creative digital marketing, SEO and website solutions for growing businesses.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
