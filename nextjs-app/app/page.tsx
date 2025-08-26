import Container from "@/components/Container";
import HomeBanner from "@/components/HomeBanner";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="p-10">
      <Container>
        <HomeBanner />
      </Container>
    </div>
  );
}
