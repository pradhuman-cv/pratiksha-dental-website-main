import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { businessConfig } from "@/config/business";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${businessConfig.name} | Best Dentist in ${businessConfig.locality}, ${businessConfig.city}`,
  description: `${businessConfig.tagline}. Rated ${businessConfig.stats.googleRating}/5 by ${businessConfig.stats.totalReviews} patients in ${businessConfig.city}. Book painless dental care & WhatsApp consultation.`,
  keywords: [
    `Dentist in ${businessConfig.locality}`,
    `Dental Clinic in ${businessConfig.city}`,
    `Painless Root Canal ${businessConfig.city}`,
    `Dental Implants ${businessConfig.city}`,
    businessConfig.name,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: businessConfig.name,
    description: businessConfig.tagline,
    telephone: businessConfig.phoneRaw,
    address: {
      "@type": "PostalAddress",
      streetAddress: businessConfig.fullAddress,
      addressLocality: businessConfig.city,
      addressCountry: "IN",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: businessConfig.stats.googleRating,
      reviewCount: businessConfig.stats.totalReviews.replace("+", ""),
    },
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} bg-slate-50 text-slate-900 antialiased pb-20 md:pb-0`}>
        {children}
      </body>
    </html>
  );
}
