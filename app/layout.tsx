import type { Metadata } from "next";
import { Karla } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';

const karlaSans = Karla({
  weight: ['400', '600', '700', '800'],
  style: ['normal', 'italic'],
  subsets: ["latin"],
});

config.autoAddCss = false;

export const metadata: Metadata = {
  title: "Jude Andy Convencido | Software Engineer Portfolio",
  description: "Explore the portfolio of Jude Andy Convencido, a skilled software engineer with expertise in web development, CMS, and database management.",
  keywords: "Jude Andy Convencido, Software Engineer, Web Developer, Portfolio, Full Stack Developer",
  authors: [{ name: "Jude Andy Convencido" }],
  openGraph: {
    title: "Jude Andy Convencido | Software Engineer Portfolio",
    description: "Explore the portfolio of Jude Andy Convencido, showcasing expertise in web development, CMS, and database management.",
    url: "https://jconvencido.com",
    type: "website",
    images: [
      {
        url: "https://media.licdn.com/dms/image/v2/D5603AQHyHL-rFBdOEQ/profile-displayphoto-shrink_400_400/B56ZXBITXeGoAo-/0/1742701936124?e=1752710400&v=beta&t=1Iu2fvJ4qBofNpC65CicFqle6dw6hglM0Q562psz0a8",
        width: 1200,
        height: 630,
        alt: "Jude Andy Convencido Portfolio",
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Jude Andy Convencido",
              jobTitle: "Software Engineer",
              url: "https://jconvencido.com",
              sameAs: [
                "https://github.com/jconvencido",
                "https://linkedin.com/in/jconvencido",
              ],
            }),
          }}
        />
      </head>
      <body className={`antialiased dark:bg-gray-900 dark:text-gray-200`} style={{ fontFamily: karlaSans.style.fontFamily }}>
        <Header />
            {children}
      </body>
    </html>
  );
}
