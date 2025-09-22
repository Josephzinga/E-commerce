import { Product } from "@/sanity.types";
import PriceView from "./PriceView";
import { urlFor } from "@/sanity/image";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AddToCartButton from "./AddToCartButton";

const ProductCard = ({ product }: { product: Product }) => {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    setWidth(window.innerWidth);
  }, []);

  return (
    <div className="group text-sm rounded-lg overflow-hidden shadow-md">
      <div className="bg-gradient-to-r from-zinc-200 via-zinc-300 to-zinc-200 overflow-hidden relative">
        {product?.images && (
          //c'est link indique d'aller chercher le produit correspondate dans la page unique de chaque produit
          <Link
            href={{
              pathname: `/product/${product?.slug?.current}`,
            }}>
            <Image
              src={urlFor(product?.images[0]).url()}
              alt="productImage"
              width={500}
              height={500}
              priority
              className={`w-full h-72 object-contain overflow-hidden hoverEffect ${product?.stock === 0 ? "opacity-80" : "group-hover:scale-105"}`}
            />
          </Link>
        )}
        {product?.stock === 0 && (
          <div className="absolute top-0 left-0 w-full h-full bg-muted-foreground/50 flex items-center justify-center">
            <p className="text-base text-white font-semibold text-center">
              Out of Stok
            </p>
          </div>
        )}
      </div>
      <div className="py-3 px-2 flex flex-col gap-1.5 bg-zinc-50 border border-t-0 rounded-tl-none rounded-tr-none">
        <h2 className="font-semibold line-clamp-1">{product?.name} </h2>
        <p className="min-h-[40px] line-clamp-2 font-family-lato">
          {product?.intro}
        </p>
        <PriceView
          className="text-lg"
          price={product?.price}
          discount={product?.discount}
        />
        <AddToCartButton product={product} />
      </div>
    </div>
  );
};

export default ProductCard;
