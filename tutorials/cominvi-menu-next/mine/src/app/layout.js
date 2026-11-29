import Menu from "@/components/Menu";
import "./globals.css";
import { ViewportSync } from "ap-ds-storybook";

export const metadata = {
  title: "Off-Canvas Menu | Codegrid",
  description: "Off-Canvas Menu | Codegrid",
};

export default function RootLayout({ children }) {
  return (
    <html data-theme="core_dark" lang="en">
      <body>
        {/* keeps data-viewport on <html> in sync with window width */}
        <ViewportSync />
        <Menu>{children}</Menu>
      </body>
    </html>
  );
}
