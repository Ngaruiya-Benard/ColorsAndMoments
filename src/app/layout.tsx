import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/common/Navigation";
import Footer from "@/components/common/Footer";

export const metadata: Metadata = {
  title: "PhotoStudio - Professional Photography",
  description: "Professional photography services for weddings, portraits, events, and commercial photography",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
