import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Using Inter for that clean, Apple-like typography
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Alex Developer | Frontend Engineer",
  description: "Portfolio of Alex, a passionate Frontend Developer specializing in React, Next.js, and modern web architectures.",
  openGraph: {
    title: "Alex Developer | Portfolio",
    description: "Modern frontend engineering portfolio.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        {/* Navbar would go here */}
        <main>{children}</main>
        {/* Footer would go here */}
      </body>
    </html>
  );
}