import type { Metadata } from "next";
import { Karla } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";

const karlaSans = Karla({
  weight: ['400', '600', '700', '800'],
  style: ['normal', 'italic'],
  subsets: ["latin"],
});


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
        className={`antialiased`}
        style={{ fontFamily: karlaSans.style.fontFamily }}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
