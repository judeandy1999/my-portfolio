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
  title: "Jude Andy | Portfolio",
  description: "Jude Andy is a software engineer with over 4 years of experience in building web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased dark:bg-gray-900 dark:text-gray-200`}
        style={{ fontFamily: karlaSans.style.fontFamily }}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
