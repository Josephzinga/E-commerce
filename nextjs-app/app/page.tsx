import Container from "@/components/Container";
import HomeBanner from "@/components/HomeBanner";
import ProductGrid from "@/components/ProductGrid";

export default function Home() {
  return (
    <div className="p-1 w-full h-full">
      <Container className="!flex !flex-col max-w-screen-2xl !mx-1 !px-1.5 py-10">
        <HomeBanner />
        <ProductGrid />
        {/* <ThemeSwither/> */}
      </Container>
    </div>
  );
}
