
import "./globals.css";

export const metadata = {
  title: "Aurelia Residences",
  description: "Luxury Residential Project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
