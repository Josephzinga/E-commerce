import Container from "@/components/Container";
import HomeBanner from "@/components/HomeBanner";
import ProductGrid from "@/components/ProductGrid";
import { productType } from "@/constants/indext";
import { client as sanityClient } from "@/sanity/client";
import { QueryClient, dehydrate } from "@tanstack/react-query";
import ReactQueryProvider from "./providers/ReactQueryProvider";
import { getProductsByVariant } from "@/sanity/queries/queries";

export default function Home() {
  return (
    <div className="p-1 w-full h-full">
      <Container className="!flex !flex-col max-w-screen-2xl !mx-1 !px-1.5 py-10">
        <HomeBanner />
        <ProductGrid />
      </Container>
    </div>
  );
}
