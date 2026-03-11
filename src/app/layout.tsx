import type { Metadata } from "next";
import { Cormorant_Garamond, Josefin_Sans } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const josefin = Josefin_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Himmus Photography | Cinematic Wedding & Portrait Artist",
  description: "Bespoke wedding artistry, maternity, and newborn photography by Himanshu. Capturing moments worth forever in Tirupati, Bangalore, and beyond.",
  keywords: ["Wedding Photography", "Maternity Shoot", "Newborn Photography", "Tirupati Photographer", "Cinematic Wedding", "Himmus Photography"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${josefin.variable} antialiased`}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
