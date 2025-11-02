import type { Metadata } from "next";

import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ClerkProvider } from "@clerk/nextjs";
import localFont from "next/font/local";
import AnimateHeaderScroll from "@/components/AnimateHeaderScroll";
import ProgressBarProvider from "@/components/ProgresBar";
import ParticlesBackground from "@/components/ParticlesBackground";
import AppToaster from "@/components/AppToaster";
import { dehydrate, QueryClient } from "@tanstack/react-query";
import { productType } from "@/constants/indext";
import ReactQueryProvider from "./providers/ReactQueryProvider";
import { getProductsByVariant } from "@/sanity/queries/queries";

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

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const queryClient = new QueryClient();

  const defaultTab = productType[0]?.value || "";

  await queryClient.prefetchQuery({
    queryKey: ["products", defaultTab.toLocaleLowerCase()],
    queryFn: () => getProductsByVariant(defaultTab),
  });
  const dehydrated = dehydrate(queryClient);
  return (
    <ClerkProvider>
      <html lang="fr">
        <body
          className={`${raleway.variable} ${lato.variable} ${roboto.variable} antialiased`}>
          <ProgressBarProvider>
            <ReactQueryProvider dehydratedState={dehydrated}>
              <AnimateHeaderScroll>
                <Header />
              </AnimateHeaderScroll>

              {children}

              <Footer />
            </ReactQueryProvider>
          </ProgressBarProvider>
          <ParticlesBackground />
          <AppToaster />
        </body>
      </html>
    </ClerkProvider>
  );
}
