
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://scale-with-prabh-website.vercel.app";
const GTM_ID = "GTM-K9X4RZWK";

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
        {/* Google Tag Manager - fallback */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>

        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
        >
          {`
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({
                'gtm.start': new Date().getTime(),
                event:'gtm.js'
              });
              var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),
              dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');
          `}
        </Script>

        {/* Website Schema Markup */}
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
