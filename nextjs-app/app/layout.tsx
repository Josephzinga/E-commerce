import type { Metadata } from "next";

import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ClerkProvider } from "@clerk/nextjs";
import localFont from "next/font/local";
import AnimateHeaderScroll from "@/components/AnimateHeaderScroll";
import { Toaster } from "react-hot-toast";
import ProgressBarProvider from "@/components/ProgresBar";
import NextTopLoader from "nextjs-toploader";
import ParticlesBackground from "@/components/ParticlesBackground";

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
    template: "%s",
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
          <ProgressBarProvider>
            <AnimateHeaderScroll>
              <Header />
            </AnimateHeaderScroll>
            {children}
            <Footer />
            <ParticlesBackground />
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: "#305dd6ff",
                  color: "#ffffffff",
                },
                duration: 2000,
                icon: "👏",
                iconTheme: {
                  primary: "#000",
                  secondary: "#fff",
                },

                // Aria
                ariaProps: {
                  role: "status",
                  "aria-live": "polite",
                },

                // Additional Configuration
                removeDelay: 1000,

                // Toaster instance
                toasterId: "default",
              }}
            />
          </ProgressBarProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
