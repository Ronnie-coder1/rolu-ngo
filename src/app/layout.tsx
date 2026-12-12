// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rolu-ngo.vercel.app"),

  title: "ROLU – Empowering Communities Across Ghana",

  description:
    "Support ROLU Initiative in empowering communities across Ghana through education, healthcare, volunteering and sustainable economic development.",

  keywords: [
    "ROLU Initiative",
    "NGO in Ghana",
    "community development Ghana",
    "education support",
    "healthcare support",
    "volunteer Ghana",
    "charity Ghana",
    "economic empowerment",
  ],

  alternates: {
    canonical: "https://rolu-ngo.vercel.app/",
  },

  openGraph: {
    title: "ROLU – Empowering Communities Across Ghana",
    description:
      "Join ROLU Initiative in supporting education, healthcare and community development across Ghana.",
    url: "https://rolu-ngo.vercel.app/",
    siteName: "ROLU Initiative",
    images: [
      {
        url: "/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "ROLU Initiative – Empowering Communities",
      },
    ],
    type: "website",
    locale: "en_GH",
  },

  twitter: {
    card: "summary_large_image",
    title: "ROLU – Empowering Communities Across Ghana",
    description:
      "Join ROLU Initiative in making a difference through education, healthcare and community development.",
    images: ["/thumbnail.png"],
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/thumbnail.png?v=1",
    apple: "/thumbnail.png?v=1",
  },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Outfit:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        
        {/* Paystack inline JS — loaded globally */}
        <script src="https://js.paystack.co/v1/inline.js" async />
      </head>
      <body>{children}</body>
    </html>
  );
}
