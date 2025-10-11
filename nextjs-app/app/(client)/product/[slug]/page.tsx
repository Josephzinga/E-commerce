import AddToCartButton from "@/components/AddToCartButton";
import Container from "@/components/Container";
import ImageView from "@/components/ImageView";
import PriceView from "@/components/PriceView";
import ProductCharacteristics from "@/components/ProductCharacteristics";
import generateMetadataFromLib from "@/lib/generateMetadata";
import { getProductBySlug } from "@/sanity/queries/queries";
import {
  BoxIcon,
  FileQuestion,
  Heart,
  ListOrderedIcon,
  Share,
} from "lucide-react";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  return generateMetadataFromLib({ params });
}

const SingleProductPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return notFound();
  }
  return (
    <Container className="mt-[5rem] py-10 flex flex-col md:flex-row md:items-start gap-10">
      {product?.images && <ImageView images={product?.images} />}
      <div className="w-full h-full md:h-1/2 flex flex-col gap-5">
        <div className="w-full h-full">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            {product?.name}{" "}
          </h2>
          <PriceView
            price={product?.price}
            discount={product?.discount}
            className="text-lg font-bold"
          />
        </div>
        {product?.stock && (
          <p className="bg-emerald-100 w-24 text-center text-emerald-600 text-sm py-2.5 font-semibold rounded-lg ">
            In stock
          </p>
        )}
        <p className="text-sm text-gray-600 tracking-wide">
          {product?.description}{" "}
        </p>
        <div className="flex items-center gap-2.5 lg:gap-5">
          <AddToCartButton
            product={product}
            className="bg-gray-900/80 text-slate-100 hover:bg-gray-900 hoverEffect"
          />
          <button className="border-2 border-border/30 text-gray-900/60 px-2.5 py-1.5 rounded-md hover:text-gray-900 hover:border-border hoverEffect ">
            <Heart className="w-5 h-5" />
          </button>
        </div>
        <ProductCharacteristics product={product} />
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border py-5 -mt-2">
          <div className="flex items-center gap-2 text-sm text-gray-950 hover:text-rose-600 hoverEffect">
            <BoxIcon className="w-5 h-5" />
            <p>compare color</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-950 hover:text-rose-600 hoverEffect">
            <FileQuestion className="w-5 h-5" />
            <p>Ask a question</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-950 hover:text-rose-600 hoverEffect">
            <ListOrderedIcon className="w-5 h-5" />
            <p>Delevery & return</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-950 hover:text-rose-600 hoverEffect">
            <Share className="w-5 h-5" />
            <p>Share</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <div className="border border-border text-center p-3 hover:border-gray-800 rounded-md hoverEffect">
            <p className="text-base font-semibold text-gray-900 ">
              Free shipping
            </p>
            <p className="text-sm text-gray-500">
              Free shipping over order $120
            </p>
          </div>

          <div className="border border-border text-center p-3 hover:border-gray-800 rounded-md hoverEffect">
            <p className="text-base font-semibold text-gray-900 ">
              Flexible Payment
            </p>
            <p className="text-sm text-gray-500">
              Pay with Multiple Credit Cards
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default SingleProductPage;
