import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap', 
});

export const metadata: Metadata = {
  title: "Randomous | Premium Publishing Platform",
  description: "Elite insights on Digital Marketing, SEO, and AI Tools.",
};

// This is the new, correct way to handle mobile scaling in Next.js 15
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased bg-background text-foreground selection:bg-white/20`}>
        {children}
      </body>
    </html>
  );
}