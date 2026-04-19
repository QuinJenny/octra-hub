import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: {
    default: "Octra Hub - Buy OCT Token | FHE Layer-1 Auction Live",
    template: "%s | Octra Hub"
  },
  description: "The official community portal for the Octra FHE Layer-1 blockchain. Universal Encrypted Compute for AI, blockchain, and apps.",
  keywords: ["Octra", "FHE", "Blockchain", "Privacy", "Encrypted Compute", "AI", "L1", "Octra Hub", "Crypto"],
  authors: [{ name: "Octra Community" }],
  openGraph: {
    title: "Octra Hub | Universal Encrypted Compute",
    description: "Official community portal for the Octra FHE Layer-1 blockchain.",
    url: "https://octra.org",
    siteName: "Octra Hub",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Octra Hub | Universal Encrypted Compute",
    description: "Official community portal for the Octra FHE Layer-1 blockchain.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-background text-foreground">
        <Navbar />
        <div className="pt-16 min-h-screen">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
