import "./globals.css";
import { ViewportSync } from "ap-ds-storybook";
import ReactLenis from "lenis/react";

import Navbar from "@/components/Navbar";

export const metadata = {
  title: "View Transition API | Codegrid",
  description: "View Transition API | Codegrid",
};

export default function RootLayout({ children }) {
  return (
    <html data-theme="core_dark" lang="en">
      <body>
        {/* keeps data-viewport on <html> in sync with window width */}
        <ViewportSync />
        <ReactLenis root />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
