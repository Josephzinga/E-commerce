"use client";

import { CATEGORIES_QUERYResult } from "@/sanity.types";
import { Button } from "./ui/button";

interface Props {
  categories: CATEGORIES_QUERYResult;
  slug: string;
}

const CategoryProducts = ({ categories, slug }: Props) => {
  return (
    <div className="flex flex-col md:flex-row py-5 items-start gap-5">
      <div className="flex flex-col md:min-w-40 border">
        {categories?.map((item) => (
          <Button
            key={item?._id}
            className={`bg-transparent border-0 rounded-none text-gray-900 shadow-none hover:bg-gray-800 hover:text-slate-100 font-semibold hoverEffect border-b last:border-b-0 `}>
            {item?.title}
          </Button>
        ))}
      </div>
      <div>product</div>
    </div>
  );
};

export default CategoryProducts;
