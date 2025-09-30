import type { Metadata } from "next";

import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ClerkProvider } from "@clerk/nextjs";

import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import AnimateHeaderScroll from "@/components/AnimateHeaderScroll";
import { Toaster } from "react-hot-toast";

const raleway = localFont({
  src: "./fonts/font-latin.woff2",
  variable: "--font-raleway",
  weight: "100 900",
});

export const roboto = localFont({
  src: "./fonts/roboto-normal.woff2",
  variable: "--font-roboto",
  weight: "100 900",
});

const lato = localFont({
  src: "./fonts/lato-normal.woff2",
  variable: "--font-lato",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "Tulos vente produits de qualité à bamako",
    template: "%s | Tulos",
  },
  keywords: "boutique, ecommerce, produits, qualité , bamako",
  description: "Votre boutique en ligne de confiance ",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider>
      <html lang="fr">
        <body
          className={`${raleway.variable} ${lato.variable} ${roboto.variable} antialiased`}>
          <AnimateHeaderScroll>
            <Header />
          </AnimateHeaderScroll>
          {children}
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#000000",
                color: "#ffffffff",
              },
            }}
          />
        </body>
      </html>
    </ClerkProvider>
  );
}
