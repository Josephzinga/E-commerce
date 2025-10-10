"use client";

import { useEffect, useMemo, useState } from "react";

import HomeTabbar from "./HomeTabbar";
import { productType } from "@/constants/indext";
import { client } from "@/sanity/client";
import { Product } from "@/sanity.types";
import ProductCard from "./ProductCard";
import NoProductAvailable from "./NoProductAvailable";
import { motion, AnimatePresence } from "motion/react";

import ProductLoading from "./ProductLoading";

const ProductGrid = () => {
  const [selectedTab, setSelectedTap] = useState(productType[0]?.value || "");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const query = `*[_type == "product" && variant == $variant] | order(name asc)`;

  const params = useMemo(() => {
    return { variant: selectedTab.toLocaleLowerCase() };
  }, [selectedTab]);
  console.log(selectedTab);
  const prevProducts = useMemo(() => products?.length ?? 0, [products.length]);

  const minDelay = 1100;

  useEffect(() => {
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

  return (
    <div className="mt-10 flex flex-col items-center mx-3 md:mx-6 w-full md:px-4 lg:px-8 xl:px-12">
      <HomeTabbar selectedTab={selectedTab} onTabSelect={setSelectedTap} />
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4  mt-10 w-full">
          {Array(prevProducts || 4)
            .fill(null)
            .map((_, i) => (
              <ProductLoading key={i} />
            ))}
        </div>
      ) : (
        <>
          {products?.length ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-6 md:gap-8 mt-10 w-[20rem]  2xs:w-[24rem] xs:w-[28rem] sm:w-[32rem] md:w-full ">
              {products?.map((product: Product) => (
                <AnimatePresence key={product._id}>
                  <motion.div
                    layout
                    initial={{ opacity: 0.2 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}>
                    <ProductCard product={product} />
                  </motion.div>
                </AnimatePresence>
              ))}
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
