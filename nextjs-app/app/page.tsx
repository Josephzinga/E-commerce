import Container from "@/components/Container";
import HomeBanner from "@/components/HomeBanner";
import ProductGrid from "@/components/ProductGrid";
import ThemeSwither from "@/components/ThemeSwither";

export default function Home() {
  return (
    <div className="p-1">
      <Container className="">
        <HomeBanner />
        <ProductGrid />
        {/* <ThemeSwither/> */}
      </Container>
    </div>
  );
}
