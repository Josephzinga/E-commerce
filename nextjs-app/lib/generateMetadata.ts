import { Product } from "@/sanity.types";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import type { Metadata } from "next";

type Props = {
  params: { slug: string };
};

export default async function generateMetadataFormLib({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const product: Product = await client.fetch(
    `*[_type == 'product' && slug.current == $slug][0] {
   name,
   intro,
   discription,
   discount,
   images,
   price
    }`,
    { slug: slug }
  );

  if (!product) {
    return {
      title: "Produit non trouvé",
      description: "C'est produit n'existe pas ou à été supprimer",
    };
  }

  return {
    title: `${product.name} - TULOS`,
    description: product.description || product.intro,
    openGraph: {
      title: product.name,
      description: product.description || product.intro,
      images: product.images ? [urlFor(product.images[0]).url()] : [],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.description || product.intro,
      images: product.images ? [urlFor(product.images[0]).url()] : [],
    },
    alternates: {
      canonical: `http://localhost:3000/product/${product.slug}`,
    },
  };
}
