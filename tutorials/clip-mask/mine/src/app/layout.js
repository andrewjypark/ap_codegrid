import { WDXL_Lubrifont_SC, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { ViewportSync } from "ap-ds-storybook";

import Navbar from "@/components/Navbar";

const wdxlLubrifont = WDXL_Lubrifont_SC({
  variable: "--font-wdxl-lubrifont",
  subsets: ["latin"],
  weight: "400",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Clip-Mask Page Transition | Codegrid",
  description: "Clip-Mask Page Transition | Codegrid",
};

export default function RootLayout({ children }) {
  return (
    <html data-theme="core_dark"
      lang="en"
      className={`${wdxlLubrifont.variable} ${instrumentSans.variable}`}
    >
      <body>
        {/* keeps data-viewport on <html> in sync with window width */}
        <ViewportSync />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
