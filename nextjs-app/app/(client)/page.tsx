import Container from "@/components/Container";
import HomeBanner from "@/components/HomeBanner";
import ProductGrid from "@/components/ProductGrid";
import ThemeSwither from "@/components/ThemeSwither";

export default function Home() {
  return (
    <div className="p-1 w-full h-full">
      <Container className="!flex !flex-col max-w-screen-xl mx-auto px-4 py-10">
        <HomeBanner />
        <ProductGrid />
        {/* <ThemeSwither/> */}
      </Container>
    </div>
  );
}
