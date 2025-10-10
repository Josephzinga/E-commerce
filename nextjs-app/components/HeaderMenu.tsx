"use client";

import { CATEGORIES_QUERYResult } from "@/sanity.types";
import Link from "next/link";
import { usePathname } from "next/navigation";

const HeaderMenu = ({ categories }: { categories: CATEGORIES_QUERYResult }) => {
  const pathname = usePathname();
  console.log(pathname);
  return (
    <div className="hidden md:inline-flex w-1/3 items-center gap-2.5 lg:gap-5 text-lg capitalize font-semibold ">
      {categories?.map((category) => (
        <Link
          key={category?._id}
          href={`/category/${category?.slug?.current}`}
          className={`hover:text-muted-foreground text-sidebar-foreground hoverEffect relative group ${
            pathname === `/category/${category?.slug?.current}` &&
            "text-muted-foreground"
          }`}>
          {category?.title}

          <span
            className={`absolute hoverEffect -bottom-0.5 group-hover:left-0 bg-muted-foreground right-1/2 w-0 h-0.5 group-hover:w-1/2 ${
              pathname === `/category/${category?.slug?.current}` && "w-1/2 "
            }`}
          />
          <span
            className={`absolute hoverEffect -bottom-0.5 group-hover:right-0 bg-muted-foreground left-1/2 w-0 h-0.5 group-hover:w-1/2 ${
              pathname === `/category/${category?.slug?.current}` && "w-1/2 "
            }`}
          />
        </Link>
      ))}
    </div>
  );
};

export default HeaderMenu;
