import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://scale-with-prabh-website.vercel.app"),

  title: "Scale with Prabh | Digital Growth Agency",

  description:
    "Scale with Prabh helps businesses build a stronger digital presence through SEO, local SEO, e-commerce, website design, social media, content and Meta Ads.",

  keywords: [
    "Digital Marketing Agency Ludhiana",
    "SEO Services Ludhiana",
    "Local SEO",
    "Website Design",
    "E-commerce Website",
    "Social Media Management",
    "Meta Ads",
  ],

  verification: {
    google: "gi71fMnBfGgps-TLW2zyV3bpoZ-5inVVhR1yamIODDQ",
  },

  openGraph: {
    title: "Scale with Prabh | Digital Growth Agency",
    description: "We build brands. We create growth.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
