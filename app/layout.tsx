import type { Metadata }
from "next";

import "./globals.css";

export const metadata:
Metadata = {

  title:
    "FitClub | Premium Men's Fashion",

  description:
    "Discover premium men's fashion including Korean trousers, pleated pants, shirts, linen wear and accessories curated by FitClub.",

  keywords: [
    "fitclub",
    "mens fashion india",
    "korean trousers men",
    "pleated trousers",
    "baggy pants",
    "linen shirts men",
    "premium mens fashion",
    "old money fashion men",
  ],

  authors: [
    {
      name:
        "FitClub",
    },
  ],

  creator:
    "FitClub",

  metadataBase:
    new URL(
      "https://fitclub.vercel.app"
    ),

  openGraph: {

    title:
      "FitClub | Premium Men's Fashion",

    description:
      "Premium men's fashion including Korean trousers, pleated pants, shirts and accessories.",

    url:
      "https://fitclub.vercel.app",

    siteName:
      "FitClub",

    images: [
      {
        url:
          "/logo.jpeg",

        width:
          1200,

        height:
          630,

        alt:
          "FitClub",
      },
    ],

    locale:
      "en_IN",

    type:
      "website",
  },

  twitter: {

    card:
      "summary_large_image",

    title:
      "FitClub | Premium Men's Fashion",

    description:
      "Premium men's fashion curated by FitClub.",

    images: [
      "/logo.jpeg",
    ],
  },

  robots: {

    index:
      true,

    follow:
      true,

    googleBot: {

      index:
        true,

      follow:
        true,

      "max-video-preview":
        -1,

      "max-image-preview":
        "large",

      "max-snippet":
        -1,
    },
  },

  category:
    "fashion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children:
    React.ReactNode;
}>) {
  return (
    <html lang="en">

      <body>
        {children}
      </body>

    </html>
  );
}