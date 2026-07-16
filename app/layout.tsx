import type { Metadata } from "next";
import "./globals.css";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: {
    default: "Debonair Orlando",
    template: "%s | Debonair Orlando",
  },
  description:
    "Debonair Supper Club in Downtown Orlando—immersive dining, entertainment, private events, and unforgettable celebrations.",
  icons: {
    icon: `${BASE_PATH}/debonair/favicon.ico`,
    shortcut: `${BASE_PATH}/debonair/favicon.ico`,
  },
  openGraph: {
    title: "Debonair Orlando",
    description:
      "Immersive dining, entertainment, private events, and unforgettable celebrations in Downtown Orlando.",
    type: "website",
    images: [
      {
        url: `${BASE_PATH}/og.png`,
        width: 1536,
        height: 1024,
        alt: "Debonair Supper Club Orlando",
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
