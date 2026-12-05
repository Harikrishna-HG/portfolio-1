import type { Metadata, Viewport } from "next";
import { Lato } from "next/font/google";
import { LanguageInit } from "@/components/LanguageProvider";
import JsonLd from "@/components/JsonLd";
import { siteDescription, siteName, siteTitle, siteUrl } from "@/lib/site";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
});

const themeScript = `(function(){try{var root=document.documentElement;var t=localStorage.getItem('theme');if(t==='dark'){root.classList.add('dark')}else{root.classList.remove('dark')}var l=localStorage.getItem('lang');if(l==='ne'){root.classList.add('lang-pending')}}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: "Harikrishna Gautam" }],
  keywords: [
    "Harikrishna Gautam",
    "Software Developer Nepal",
    "Software Developer Kathmandu",
    "ASP.NET Core Developer Nepal",
    ".NET Developer Nepal",
    "C# Developer Nepal",
    "Laravel Developer Nepal",
    "PHP Developer Nepal",
    "SQL Server Developer",
    "Full Stack Developer Nepal",
    "Web Developer Nepal",
  ],
  applicationName: siteName,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    url: siteUrl,
    siteName,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    creator: "@hrkshnagtm",
  },
  other: {
    "msapplication-TileImage": "/apple-icon.png",
    "msapplication-TileColor": "#8000ff",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#8000ff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={lato.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body suppressHydrationWarning>
        <JsonLd />
        <LanguageInit />
        {children}
      </body>
    </html>
  );
}
