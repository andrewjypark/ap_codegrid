import "./globals.css";
import { ViewportSync } from "ap-ds-storybook";

import Nav from "@/components/Nav";
import TransitionProvider from "@/providers/TransitionProvider";

export const metadata = {
  title: "Block Reveal Page Transition | Codegrid",
  description: "Next.js page transition, powered by next-transition-router.",
};

export default function RootLayout({ children }) {
  return (
    <html data-theme="core_dark" lang="en">
      <body>
        {/* keeps data-viewport on <html> in sync with window width */}
        <ViewportSync />
        <TransitionProvider>
          <Nav />
          {children}
        </TransitionProvider>
      </body>
    </html>
  );
}
