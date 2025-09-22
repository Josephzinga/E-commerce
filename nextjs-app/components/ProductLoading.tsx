"use client";

import { motion } from "motion/react";
import { Loader2 } from "lucide-react";
import { Skeleton } from "./ui/skeleton";
import { Product } from "@/sanity.types";

const ProductLoading = () => {
  return (
    <div className="group text-sm rounded-lg overflow-hidden shadow-md">
      <div className="w-full h-72 bg-gradient-to-tl from-zinc-300 via-gray-300 to-zinc-300 animate-pulse" />
      <div className="py-3 px-2 flex flex-col gap-1.5 bg-zinc-50 border border-t-0 rounded-tl-none rounded-tr-none">
        <div className="h-4 w-32 bg-gray-300 animate-pulse rounded-md" />
        <div className="h-3 w-full bg-gray-200 animate-pulse rounded-md" />
        <div className="h-3 w-2/3 bg-gray-200 animate-pulse rounded-md" />
        <div className="h-5 w-20 bg-gray-300 animate-pulse rounded-md mt-2" />
        <div className="h-9 w-full bg-gray-400 animate-pulse rounded-md mt-2" />
      </div>
    </div>
  );
};
{
  /*  <div className="flex flex-col h-[455px] w-[288p] ">
      <span className="h-[288px] animate-pulse bg-gradient-to-tl from-zinc-100 via-zinc-300 to-zinc-400 rounded-t-lg" />
      <div className="h-[calc(455px-288px)] rounded-b-lg">
        <span className=" h-full w-ful !rounded-t-none flex flex-col relative animate-puls bg-accent rounded-b-lg items-center" >
          <span className="absolute left-2.5 top-2.5 w-40 h-3 bg-gray-400 animate-pulse rounded-md"/>
          <span className="absolute left-2.5 top-8 w-60 h-3 bg-gray-400 animate-pulse rounded-md"/>
          <span className="absolute left-2.5 top-23 w-35 h-4 bg-gray-400 animate-pulse rounded-md"/>
          <span className="absolute bottom-2.5 bg-gradient-to-r from-zinc-300 via-zinc-200 to-zinc-400 w-[calc(100%-20px)] h-[38px] z-10 animate-pulse rounded-lg mx-auto"/>
        </span>
      </div>
    </div> */
}
export default ProductLoading;
{
  /*<div className="flex flex-col items-center justify-center py-10 min-h-80 space-x-4 text-center bg-border rounded-lg w-full mt-10">
          <motion.div className="flex items-center space-x-2 text-chart-3">
            <Loader2 className=" animate-spin" />
            <span className="text-lg font-semibold">Product is loading</span>
          </motion.div>
        </div>*/
}
