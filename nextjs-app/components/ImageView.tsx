"use client";

import {
  internalGroqTypeReferenceTo,
  SanityImageCrop,
  SanityImageHotspot,
} from "@/sanity.types";
import { urlFor } from "@/sanity/image";

import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { useState } from "react";

interface Props {
  images?: Array<{
    asset?: {
      _ref: string;
      _type: "reference";
      _weak?: boolean;
      [internalGroqTypeReferenceTo]?: "sanity.imageAsset";
    };
    media?: unknown;
    hotspot?: SanityImageHotspot;
    crop?: SanityImageCrop;
    _type: "image";
    _key: string;
  }>;
}

const ImageView = ({ images = [] }: Props) => {
  const [active, setActive] = useState(images[0]);
  return (
    <div
      className="w-full md:h-1/2 space-y-2 md:space-y-4
    ">
      <AnimatePresence mode="wait">
        <motion.div
          key={active?._key}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-h-[34rem] min-h-[28rem] border border-border rounded-md overflow-hidden bg-slate-100 group">
          <Image
            src={urlFor(active).url()}
            alt="ProductImage"
            width={700}
            height={700}
            priority
            className="w-full h-96 max-h-[34rem] min-h-[31.2rem] object-contain group-hover:scale-110 hoverEffect rounded-md
           "
          />
        </motion.div>
      </AnimatePresence>
      <div className="grid grid-cols-6 gap-2 h-20 md:h-28">
        {images?.map((img) => (
          <button
            onClick={() => setActive(img)}
            key={img?._key}
            className={`border rounded-md overflow-hidden ${active?._key === img?._key ? "ring-1 ring-gray-800" : ""}`}>
            <Image
              src={urlFor(img).url()}
              alt="productImage"
              width={100}
              height={100}
              className="w-full h-auto object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ImageView;
