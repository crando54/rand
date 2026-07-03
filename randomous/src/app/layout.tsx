import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// We use Inter: it is elegant, highly readable, and extremely reliable for builds
const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap', 
});

export const metadata: Metadata = {
  title: "Randomous | Premium Publishing Platform",
  description: "Elite insights on Digital Marketing, SEO, and AI Tools.",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} antialiased bg-background text-foreground selection:bg-white/20`}
      >
        {children}
      </body>
    </html>
  );
}