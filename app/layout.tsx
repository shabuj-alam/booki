import type { Metadata } from "next";
import {IBM_Plex_Serif, Mona_Sans} from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";

const ibmPlexSerif = IBM_Plex_Serif({
  variable: "--font-ibm-plex-serif",
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap'
});

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ['latin'],
  display: 'swap'
});

export const metadata: Metadata = {
  title: "Bookified",
  description: "Transform your book into interactive AI conversations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
      >
        <body
            className={cn("relative", "antialiased", ibmPlexSerif.variable, monaSans.variable, "font-sans")}
        >
          <Navbar />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
