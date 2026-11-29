import { Instrument_Serif, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { ViewportSync } from "ap-ds-storybook";

import NavBar from "@/components/Navbar";
import TransitionProvider from "@/providers/TransitionProvider";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Grid Shutter Page Transition | Codegrid",
  description: "Grid Shutter Page Transition | Codegrid",
};

export default function RootLayout({ children }) {
  return (
    <html data-theme="core_dark"
      lang="en"
      className={`${instrumentSerif.variable} ${instrumentSans.variable}`}
    >
      <body>
        {/* keeps data-viewport on <html> in sync with window width */}
        <ViewportSync />
        <TransitionProvider>
          <NavBar />
          {children}
        </TransitionProvider>
      </body>
    </html>
  );
}
