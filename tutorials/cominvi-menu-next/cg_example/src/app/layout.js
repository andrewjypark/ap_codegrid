import Menu from "@/components/Menu";
import "./globals.css";

export const metadata = {
  title: "Off-Canvas Menu | Codegrid",
  description: "Off-Canvas Menu | Codegrid",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Menu>{children}</Menu>
      </body>
    </html>
  );
}
