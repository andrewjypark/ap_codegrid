import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ViewportSync } from "ap-ds-storybook";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Next JS Scroll Animation | Codegrid",
  description: "Next JS Scroll Animation | Codegrid",
};

export default function RootLayout({ children }) {
  return (
    <html data-theme="core_dark" lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {/* keeps data-viewport on <html> in sync with window width */}
        <ViewportSync />
        {children}
      </body>
    </html>
  );
}
