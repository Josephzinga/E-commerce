import Container from "@/components/Container";
import { getProductBySlug } from "@/sanity/helpers/queries";

const SingleProductPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  console.log(product);
  return (
    <div>
      <Container>
        <div>SingleProductPage</div>
      </Container>
    </div>
  );
};

export default SingleProductPage;
