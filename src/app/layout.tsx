import type { Metadata } from "next";
import { Bebas_Neue, Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Boat Wash LLC — Keep Your Boat Looking New for a Lifetime",
  description:
    "Subscription-based interior and exterior boat cleaning with proprietary mold-prevention. Mobile service to your dock, lift, marina, or trailer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bebasNeue.variable} ${cormorantGaramond.variable} ${manrope.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
