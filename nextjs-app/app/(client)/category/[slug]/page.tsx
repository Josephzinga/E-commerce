import CategoryProducts from "@/components/CategoryProducts";
import Container from "@/components/Container";
import Title from "@/components/Title";
import { getAllCategories } from "@/sanity/queries/queries";

const CategoryPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const categories = await getAllCategories();
  return (
    <Container className="mt-[5rem] py-10 flex flex-col">
      <Title className="text-xl">
        Produits par catégorie{" "}
        <span className="font-bold text-gray-600 capitalize tracking-wide">
          {slug && slug}{" "}
        </span>
      </Title>
      <CategoryProducts categories={categories || []} slug={slug} />
    </Container>
  );
};

export default CategoryPage;
