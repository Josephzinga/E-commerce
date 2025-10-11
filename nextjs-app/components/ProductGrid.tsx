"use client";

import { useMemo, useState } from "react";

import HomeTabbar from "./HomeTabbar";
import { productType } from "@/constants/indext";

import { Product } from "@/sanity.types";
import ProductCard from "./ProductCard";
import NoProductAvailable from "./NoProductAvailable";
import { motion, AnimatePresence } from "motion/react";

import ProductLoading from "./ProductLoading";
import { useQuery } from "@tanstack/react-query";
import { getProductsByVariant } from "@/sanity/queries/queries";

const ProductGrid = () => {
  const [selectedTab, setSelectedTap] = useState(productType[0]?.value || "");
  // const [products, setProducts] = useState([]);
  // const [loading, setLoading] = useState(false);

  const params = useMemo(() => {
    return { variant: selectedTab.toLocaleLowerCase() };
  }, [selectedTab]);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products", selectedTab],
    queryFn: () => getProductsByVariant(params.variant),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });
  const prevProducts = useMemo(() => products?.length ?? 0, [products.length]);

  /* useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const start = Date.now();
      try {
        const response = await client.fetch(query, params);
        setProducts(response);
      } catch (error) {
        console.log("Product fetching error", error);
      } finally {
        const elapsed = Date.now() - start;
        const delay = minDelay > elapsed ? minDelay - elapsed : 0;
        setTimeout(() => {
          setLoading(false);
        }, delay);
      }
    };
    fetchData();
  }, [query, params]);
*/
  return (
    <div className="mt-10 flex flex-col items-center mx-3 md:mx-6 w-full md:px-4 lg:px-8 xl:px-12">
      <HomeTabbar selectedTab={selectedTab} onTabSelect={setSelectedTap} />
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-2 sm:gap-6 md:gap-8 mt-10 w-[20rem] 2xs:w-[24rem] xs:w-[28rem] sm:w-[32rem] md:w-full">
          {Array.from({ length: prevProducts || 4 }).map((_, i) => (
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
            <NoProductAvailable selectedTab={selectedTab} />
          )}
        </>
      )}
    </div>
  );
};

export default ProductGrid;
