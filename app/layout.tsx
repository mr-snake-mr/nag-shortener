import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "nag.short — URL Shortener",
  description:
    "High-performance serverless URL shortener with Edge redirects.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-950 text-white antialiased`}>
        {children}
        <Script src="https://telemetry-black.vercel.app/t.js" data-project="url_shortener" strategy="afterInteractive" />
      </body>
    </html>
  );
}