import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ross & Amanda · September 26, 2027",
  description:
    "Ross Amico and Amanda Byer are getting married on September 26, 2027 at The Crescent Beach Club in Bayville, New York.",
  openGraph: {
    title: "Ross & Amanda · September 26, 2027",
    description: "The Crescent Beach Club · Bayville, New York",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FBF1EA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,400;1,500;1,600&family=Lato:wght@400;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
