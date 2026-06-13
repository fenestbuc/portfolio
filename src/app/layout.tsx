import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";
import { PostHogProvider } from "../providers/PostHogProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const robotoMono = Roboto_Mono({ subsets: ["latin"], variable: "--font-roboto-mono" });

export const metadata: Metadata = {
  manifest: "/manifest.json",
  themeColor: "#030303",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Vaibhav Sharma",
  },
  title: "Vaibhav Sharma | Founder & CEO",
  description: "Dropout building the JPMorgan Chase of the tokenized world. Founder of Kubar Labs, building NavDhan.",
  openGraph: {
    title: "Vaibhav Sharma | Founder & CEO",
    description: "Dropout building the JPMorgan Chase of the tokenized world. Founder of Kubar Labs, building NavDhan.",
    url: "https://portfolio-seven-phi-upyxb1r2ja.vercel.app",
    siteName: "Vaibhav Sharma",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaibhav Sharma | Founder",
    description: "Building NavDhan embedded credit marketplace @kubarlabs",
    creator: "@fenestbuc",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Vaibhav Sharma",
    url: "https://portfolio-seven-phi-upyxb1r2ja.vercel.app",
    sameAs: [
      "https://x.com/fenestbuc",
      "https://github.com/fenestbuc",
      "https://www.linkedin.com/in/fenestbuc/"
    ],
    jobTitle: "Founder & CEO",
    worksFor: {
      "@type": "Organization",
      name: "Kubar Labs"
    }
  };

  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${robotoMono.variable} antialiased bg-[#030303]`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PostHogProvider>
          {children}
        </PostHogProvider>
      </body>
    </html>
  );
}