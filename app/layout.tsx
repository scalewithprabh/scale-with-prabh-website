

import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://scale-with-prabh-website.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Digital Marketing & SEO Agency in Ludhiana | Scale with Prabh",
    template: "%s | Scale with Prabh",
  },

  description:
    "Scale with Prabh offers digital marketing, SEO, local SEO, website design, e-commerce, social media management, content creation and Meta Ads services in Ludhiana, Punjab.",

  keywords: [
    "Digital Marketing Agency in Ludhiana",
    "SEO Services in Ludhiana",
    "Local SEO Services",
    "Website Design Ludhiana",
    "E-commerce Website Design",
    "Social Media Management",
    "Meta Ads Management",
    "Content Creation",
    "Digital Marketing Services Punjab",
    "Scale with Prabh",
  ],

  authors: [{ name: "Prabjot Kaur" }],
  creator: "Scale with Prabh",
  publisher: "Scale with Prabh",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  verification: {
    google: "gi71fMnBfGgps-TLW2zyV3bpoZ-5inVVhR1yamIODDQ",
  },

  openGraph: {
    title: "Digital Marketing & SEO Agency in Ludhiana | Scale with Prabh",
    description:
      "Grow your brand with SEO, local SEO, website design, social media marketing and Meta Ads by Scale with Prabh.",
    url: siteUrl,
    siteName: "Scale with Prabh",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Scale with Prabh | Digital Marketing & SEO",
    description:
      "Creative digital marketing, SEO and website solutions in Ludhiana, Punjab.",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Scale with Prabh",
      url: siteUrl,
      description:
        "Digital marketing, SEO, local SEO, website design, social media management, content creation and Meta Ads services.",
      email: "prabhjot8603@gmail.com",
      telephone: "+91 79731 14709",
      founder: {
        "@type": "Person",
        name: "Prabjot Kaur",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ludhiana",
        addressRegion: "Punjab",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.instagram.com/scale.with.prabh/",
        "https://www.facebook.com/profile.php?id=61598081185908",
        "https://www.linkedin.com/in/prabhjot-kaur-63814243b/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Scale with Prabh",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
