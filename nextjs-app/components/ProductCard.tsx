import { Product } from "@/sanity.types";
import PriceView from "./PriceView";
import { urlFor } from "@/sanity/image";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AddToCartButton from "./AddToCartButton";

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className="group text-sm rounded-lg overflow-hidden shadow-md w-full h-78 xs:h-85 sm:h-92 md:h-full ">
      <div className="bg-gradient-to-r from-zinc-200 via-zinc-300 to-zinc-200 overflow-hidden relative ">
        {product?.images && (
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
              className={`w-full h-45 xs:h-50 sm:h-60 md:h-65 max-h-65  object-contain overflow-hidden hoverEffect ${product?.stock === 0 ? "opacity-80" : "group-hover:scale-105"}`}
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
      <div className="py-1 sm:py-2 lg:py-3 px-2 flex flex-col gap-[3px] sm:gap-1.5 bg-zinc-50 border border-t-0 rounded-t-none h-full ">
        <h2 className="font-semibold text-lg md:text-xl truncate leading-4 sm:leading-normal">
          {product?.name}{" "}
        </h2>
        <p className="line-clamp-2  font-family-lato leading-3">
          {product?.intro}
        </p>
        <PriceView
          className="text-sm md:text-[1rem] xl:text-lg truncate font-mono"
          price={product?.price}
          discount={product?.discount}
        />
        <AddToCartButton product={product} />
      </div>
    </div>
  );
};

export default ProductCard;
