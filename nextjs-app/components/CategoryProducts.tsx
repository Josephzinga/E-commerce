"use client";

import { CATEGORIES_QUERYResult, Product } from "@/sanity.types";
import { Button } from "./ui/button";
import { useEffect, useMemo, useState } from "react";
import { client } from "@/sanity/client";
import { categoryFrench } from "@/constants/indext";
import ProductLoading from "./ProductLoading";
import { AnimatePresence, motion } from "motion/react";
import NoProductAvailable from "./NoProductAvailable";
import ProductCard from "./ProductCard";

interface Props {
  categories: CATEGORIES_QUERYResult;
  slug: string;
}

const CategoryProducts = ({ categories, slug }: Props) => {
  const [loading, setLoading] = useState(false);
  const [currentSlug, setCurrentSlug] = useState(slug);
  const [products, setProducts] = useState([]);
  const fetchProducts = async (categorySlug: string) => {
    try {
      setLoading(true);
      const query = `*[_type == 'product' && references(*[_type == 'category' && slug.current == $categorySlug]._id)] | order(name asc)`;
      const data = await client.fetch(query, { categorySlug });
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products,", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchProducts(currentSlug);
  }, [currentSlug]);

  const prevProducts = useMemo(() => products?.length ?? 0, [products.length]);
  return (
    <div className="flex flex-col md:flex-row py-5 items-start gap-5 w-full">
      <div className="flex flex-col md:min-w-40 border border-gray-700 rounded-md">
        {categories?.map((item, i) => (
          <Button
            key={item?._id}
            onClick={() => setCurrentSlug(item?.slug?.current as string)}
            className={`bg-transparent first:rounded-t-md border-0 rounded-none text-gray-900 shadow-none hover:bg-gray-800 hover:text-slate-100 font-semibold hoverEffect border-b border-b-gray-700 last:border-b-0 last:rounded-b-md ${item?.slug?.current === currentSlug && "bg-gray-800 text-white border-slate-300"}`}>
            {categoryFrench[i]}
          </Button>
        ))}
      </div>
      <div className="w-full">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-2 sm:gap-6 md:gap-8 mt-10 w-[20rem] 2xs:w-[24rem] xs:w-[28rem] sm:w-[32rem] md:w-full">
            {Array.from({ length: prevProducts || 10 }).map((_, i) => (
              <ProductLoading key={i} />
            ))}
          </div>
        ) : (
          <>
            {products?.length ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-2 sm:gap-6 md:gap-8 mt-10 w-[20rem] 2xs:w-[24rem] xs:w-[28rem] sm:w-[32rem] md:w-full ">
                <AnimatePresence>
                  {products?.map((product: Product) => (
                    <motion.div
                      key={product._id}
                      layout
                      initial={{ opacity: 0.2 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}>
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <NoProductAvailable selectedTab={currentSlug} />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CategoryProducts;
