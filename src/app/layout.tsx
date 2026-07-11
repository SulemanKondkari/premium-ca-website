import type { Metadata } from "next";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";
import ChatWidget from "@/components/ChatWidget";

export const sora = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Premium CA | Trusted Financial Experts",
  description: "Helping startups, SMEs, enterprises, and individuals simplify taxation, audit, compliance, GST, and financial strategy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${manrope.variable} antialiased`}
    >
      <body className="font-body text-foreground bg-background">
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
