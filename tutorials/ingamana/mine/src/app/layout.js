import "./globals.css";
import { ViewportSync } from "ap-ds-storybook";

export const metadata = {
  title: "Ingamana Scroll Animation | Codegrid",
  description: "Ingamana Scroll Animation | Codegrid",
};

export default function RootLayout({ children }) {
  return (
    <html data-theme="core_dark" lang="en">
      <body>
        {/* keeps data-viewport on <html> in sync with window width */}
        <ViewportSync />{children}</body>
    </html>
  );
}
